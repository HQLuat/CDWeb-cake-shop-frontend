import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "../../app/hooks";
import type { LoginRequestDTO } from "./authType";
import { loginUser, resendVerificationEmail } from "./authThunk";
import { clearMessages } from "./authSlice";
import GoogleButton from "./GoogleButton";

function LoginForm() {
  // States
  const [formData, setFormData] = useState<LoginRequestDTO>({
    username: "",
    password: "",
  });
  const [validationError, setValidationError] = useState<string>();
  const [resendEmail, setResendEmail] = useState("");

  // Thông báo chuyển từ trang đăng ký sang ("Vui lòng kiểm tra email...")
  const location = useLocation();
  const [registerNotice, setRegisterNotice] = useState<string | null>(
    (location.state as { message?: string } | null)?.message ?? null,
  );

  // Redux
  const dispatch = useAppDispatch();
  const { isLoading, error, successMessage, resendStatus } = useAppSelector(
    (state) => state.auth,
  );
  const navigate = useNavigate();

  // Xoá message cũ khi rời trang / unmount, tránh dính lại lần sau
  useEffect(() => {
    return () => {
      dispatch(clearMessages());
    };
  }, [dispatch]);

  // Nếu backend báo tài khoản chưa xác thực → hiện ô nhập email để gửi lại
  const needsVerification =
    !!error && error.toLowerCase().includes("chưa được xác thực");

  // Prefill ô resend bằng username nếu nó trông giống email
  useEffect(() => {
    if (needsVerification && !resendEmail && formData.username.includes("@")) {
      setResendEmail(formData.username);
    }
  }, [needsVerification, resendEmail, formData.username]);

  // Handle login
  const handleLogin = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRegisterNotice(null); // đã thao tác thì ẩn thông báo cũ đi

    if (formData.username.trim() === "") {
      setValidationError("Vui lòng nhập tên đăng nhập.");
      return;
    }
    if (formData.username.includes(" ")) {
      setValidationError("Tên đăng nhập không được chứa khoảng trắng.");
      return;
    }
    if (formData.password.length < 6) {
      setValidationError("Mật khẩu phải có ít nhất 6 ký tự.");
      return;
    }

    setValidationError("");

    const response = await dispatch(loginUser({ ...formData })).unwrap();

    if (response.success) {
      const role = response.data?.role;
      navigate(role === "ADMIN" ? "/admin/analytics" : "/home");
    }
  };

  // Handle resend verification email
  const handleResendVerification = async () => {
    if (!resendEmail.trim()) {
      setValidationError("Vui lòng nhập email đã dùng để đăng ký.");
      return;
    }
    setValidationError("");
    await dispatch(resendVerificationEmail(resendEmail.trim()));
  };

  return (
    <>
      {/* Right Side: Login Form Section */}
      <div className="flex-1 flex flex-col justify-center items-center relative h-full">
        {/* Form Container */}
        <div className="w-full max-w-90 flex flex-col gap-8 z-10">
          {/* Welcome Text */}
          <div className="flex flex-col gap-1">
            <h2 className="text-[#6f0001] text-3xl font-serif">Welcome Back</h2>
            <p className="text-sm opacity-80">
              Sign in to access your curated selection.
            </p>
          </div>

          {/* Thông báo từ trang đăng ký: "kiểm tra email để xác thực" */}
          {registerNotice && (
            <div className="p-3 text-sm text-[#6f0001] bg-[#fbf2ea] border border-[#6f0001]/20 rounded-lg text-center">
              {registerNotice}
            </div>
          )}

          {/* Success alert (vd: gửi lại email xác thực thành công) */}
          {successMessage && !registerNotice && (
            <div className="p-3 text-sm text-green-800 bg-green-100 border border-green-300 rounded-lg text-center">
              {successMessage}
            </div>
          )}

          {/* Error alert */}
          {(validationError || error) && (
            <div className="p-3 text-sm text-red-200 bg-red-900/50 border border-red-500/50 rounded-lg text-center flex flex-col gap-2">
              <span>{validationError || error}</span>

              {/* Nếu lỗi là do chưa xác thực email, hiện ô gửi lại */}
              {needsVerification && (
                <div className="flex flex-col gap-2 pt-2 border-t border-red-500/30">
                  <input
                    type="email"
                    placeholder="Nhập email đã đăng ký"
                    className="w-full px-4 py-2.5 bg-[#fbf2ea] text-[#3a2a26] rounded-xl text-sm outline-none"
                    value={resendEmail}
                    onChange={(e) => setResendEmail(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={handleResendVerification}
                    disabled={resendStatus === "loading"}
                    className="w-full py-2.5 bg-white text-[#6f0001] text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#fbf2ea] transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {resendStatus === "loading"
                      ? "Đang gửi..."
                      : "Gửi lại email xác thực"}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Form login */}
          <form className="flex flex-col gap-4" onSubmit={handleLogin}>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider">
                User name
              </label>
              <input
                type="text"
                placeholder="coco@xuongphepthuat.com"
                className="w-full px-5 py-3.5 bg-[#fbf2ea] rounded-2xl text-sm outline-none focus:ring-2 focus:ring-[#6f0001]/10 transition-all"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold uppercase tracking-wider">
                  Password
                </label>
                <button className="text-[#6f0001] text-[10px] hover:underline cursor-pointer">
                  Forgot?
                </button>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-5 py-3.5 bg-[#fbf2ea] rounded-2xl text-sm outline-none focus:ring-2 focus:ring-[#6f0001]/10 transition-all"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="w-3.5 h-3.5 accent-[#6f0001] cursor-pointer"
              />
              <label htmlFor="remember" className="text-xs cursor-pointer">
                Remember me
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 mt-2 bg-[#9a0002] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg hover:bg-[#8a0001] transition-all active:scale-[0.98] cursor-pointer"
            >
              {isLoading ? "Processing..." : "Sign in"}
            </button>

            <div className="text-center text-xs pt-2 opacity-60">
              <span>New here? </span>
              <Link
                to="/register"
                className="text-[#6f0001] font-semibold hover:underline cursor-pointer"
              >
                Create an account
              </Link>
            </div>
          </form>

          {/* Social Logins */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-[#6f0001]/10"></div>
              <span className="text-[10px] uppercase tracking-tighter opacity-40">
                Or continue with
              </span>
              <div className="flex-1 h-px bg-[#6f0001]/10"></div>
            </div>

            <div className="flex justify-center items-center gap-5">
              <GoogleButton
                onError={() => setValidationError("Đăng nhập Google thất bại.")}
              />
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-[#fbf2ea] text-[#5b403c] hover:bg-[#6f0001] hover:text-white transition-all shadow-sm cursor-pointer">
                <FontAwesomeIcon icon={faFacebookF} />
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-full bg-[#fbf2ea] text-[#5b403c] hover:bg-[#6f0001] hover:text-white transition-all shadow-sm cursor-pointer">
                <FontAwesomeIcon icon={faInstagram} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoginForm;
