import { useEffect, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axiosClient from "../../api/axiosClient";

function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [message, setMessage] = useState("");
  const hasCalledRef = useRef(false);

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("Thiếu mã xác thực.");
      return;
    }

    if (hasCalledRef.current) return;
    hasCalledRef.current = true;

    axiosClient
      .get(`/auth/verify`, { params: { token } })
      .then((res) => {
        setStatus("success");
        setMessage(res.data.message || "Xác thực email thành công.");
      })
      .catch((err) => {
        setStatus("error");
        setMessage(err.response?.data?.message || "Xác thực thất bại.");
      });
  }, [token]);

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 text-center px-4">
      {status === "loading" && <p>Đang xác thực email...</p>}
      {status === "success" && (
        <>
          <h2 className="text-2xl font-serif text-[#6f0001]">{message}</h2>
          <Link to="/login" className="text-[#6f0001] font-bold underline">
            Đến trang đăng nhập
          </Link>
        </>
      )}
      {status === "error" && (
        <>
          <h2 className="text-xl text-red-700">{message}</h2>
          <Link to="/login" className="text-[#6f0001] font-bold underline">
            Quay lại đăng nhập
          </Link>
        </>
      )}
    </div>
  );
}

export default VerifyEmailPage;
