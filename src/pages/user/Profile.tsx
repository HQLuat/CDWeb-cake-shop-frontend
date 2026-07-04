import React, { useState, useEffect } from 'react';
import axiosClient from '../../api/axiosClient';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, faLock, faSpinner, faSave, faUserCircle, 
  faEnvelope, faPhone, faKey, faCheckCircle, faShieldAlt 
} from '@fortawesome/free-solid-svg-icons';
import type { UserProfile, UpdateProfilePayload } from '../../features/auth/authType';

function Profile() {
  const [activeTab, setActiveTab] = useState<'info' | 'password'>('info');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  
  // Form Thông tin cá nhân
  const [formData, setFormData] = useState<UpdateProfilePayload>({
    fullName: '',
    email: '',
    phone: '',
  });

  // Form Đổi mật khẩu
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await axiosClient.get('/users/profile');
      if (response.data && response.data.success) {
        const userData = response.data.data;
        setProfile(userData);
        setFormData({
          fullName: userData.fullName || '',
          email: userData.email || '',
          phone: userData.phone || '',
        });
      }
    } catch (error: unknown) {
      console.error("Lỗi lấy thông tin cá nhân:", error);
      setMessage({ type: 'error', text: 'Không thể tải thông tin cá nhân từ máy chủ.' });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  // Xử lý lưu thông tin cá nhân
  const handleSubmitProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) {
      setMessage({ type: 'error', text: 'Họ tên và Email không được bỏ trống!' });
      return;
    }

    try {
      setSaving(true);
      setMessage(null);
      const response = await axiosClient.put('/users/profile', formData);
      
      if (response.data && response.data.success) {
        setMessage({ type: 'success', text: 'Cập nhật thông tin cá nhân thành công!' });
        setProfile(response.data.data);
      }
    } catch (error: unknown) {
      const errorMsg = (error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Có lỗi xảy ra khi cập nhật thông tin.';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setSaving(false);
    }
  };

  // Xử lý đổi mật khẩu
  const handleSubmitPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'Vui lòng điền đầy đủ tất cả các trường mật khẩu!' });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setMessage({ type: 'error', text: 'Mật khẩu mới phải có ít nhất 6 ký tự!' });
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: 'Mật khẩu xác nhận mới không trùng khớp!' });
      return;
    }

    try {
      setSaving(true);
      // Gọi lên API đổi mật khẩu (Hãy tạo endpoint POST hoặc PUT tương ứng ở Backend nếu chưa có)
      const response = await axiosClient.put('/users/change-password', {
        oldPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });

      if (response.data && response.data.success) {
        setMessage({ type: 'success', text: 'Đổi mật khẩu thành công!' });
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      }
    } catch (error: unknown) {
      const errorMsg = (error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Mật khẩu cũ không chính xác hoặc có lỗi xảy ra.';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#faf6f0] gap-3">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <FontAwesomeIcon icon={faSpinner} className="absolute text-primary animate-pulse text-lg" />
        </div>
        <p className="font-lora text-gray-600 font-medium tracking-wide">Đang đồng bộ dữ liệu cá nhân...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#faf6f0] min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 selection:bg-primary selection:text-white">
      <div className="max-w-5xl mx-auto">
        
        {/* BANNER THẾ HỆ MỚI (CHỨA AVATAR & THÔNG TIN CHÍNH) */}
        <div className="relative bg-gradient-to-r from-[#e89f71] to-[#dca379] rounded-3xl p-6 sm:p-8 shadow-lg shadow-primary/10 overflow-hidden mb-8">
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute -left-10 -bottom-10 w-52 h-52 bg-black/5 rounded-full blur-xl pointer-events-none"></div>
          
          <div className="relative flex flex-col sm:flex-row items-center gap-6 z-10">
            <div className="group relative w-24 h-24 sm:w-28 sm:h-28 bg-white/20 backdrop-blur-md rounded-2xl border-2 border-white/40 flex items-center justify-center text-white text-4xl sm:text-5xl font-lora font-bold shadow-inner transform transition-transform duration-500 hover:rotate-3 cursor-default">
              {profile?.fullName ? profile.fullName.charAt(0).toUpperCase() : 'U'}
              <div className="absolute inset-0 bg-black/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs font-sans font-normal">Cakeshop</div>
            </div>
            
            <div className="text-center sm:text-left flex-1">
              <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-2 border border-white/10">
                {profile?.roleName || 'Khách hàng thân thiết'}
              </span>
              <h1 className="font-lora text-2xl sm:text-3xl font-black text-white leading-tight">{profile?.fullName}</h1>
              <p className="text-white/80 text-sm mt-1 font-medium">Tài khoản: <span className="text-white font-bold">@{profile?.username}</span></p>
            </div>

            {/* THANH TAB DI ĐỘNG KHÔNG CẦN SIDEBAR */}
            <div className="flex bg-black/10 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 w-full sm:w-auto mt-2 sm:mt-0">
              <button 
                onClick={() => { setActiveTab('info'); setMessage(null); }}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${activeTab === 'info' ? 'bg-white text-primary shadow-md' : 'text-white hover:bg-white/10'}`}
              >
                <FontAwesomeIcon icon={faUser} /> HỒ SƠ
              </button>
              <button 
                onClick={() => { setActiveTab('password'); setMessage(null); }}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${activeTab === 'password' ? 'bg-white text-primary shadow-md' : 'text-white hover:bg-white/10'}`}
              >
                <FontAwesomeIcon icon={faLock} /> BẢO MẬT
              </button>
            </div>
          </div>
        </div>

        {/* KHU VỰC ĐIỀN BẢO MẬT / THÔNG TIN */}
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 p-6 sm:p-10 border border-gray-100/80 transition-all duration-300">
          
          {/* Thông báo Real-time */}
          {message && (
            <div className={`mb-6 px-5 py-4 rounded-2xl flex items-start gap-3 text-sm animate-fadeIn border ${
              message.type === 'success' 
                ? 'bg-emerald-50/70 text-emerald-700 border-emerald-100/80' 
                : 'bg-rose-50/70 text-rose-700 border-rose-100/80'
            }`}>
              <FontAwesomeIcon icon={message.type === 'success' ? faCheckCircle : faShieldAlt} className="mt-0.5 text-base flex-shrink-0" />
              <span className="font-medium">{message.text}</span>
            </div>
          )}

          {activeTab === 'info' ? (
            /* =================== TAB 1: THÔNG TIN CÁ NHÂN =================== */
            <div>
              <div className="mb-8">
                <h3 className="font-lora text-xl font-extrabold text-gray-800">Thông tin cơ bản</h3>
                <p className="text-gray-400 text-xs mt-1">Cập nhật thông tin công khai của bạn để nhận diện đơn hàng chính xác.</p>
              </div>

              <form onSubmit={handleSubmitProfile} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Tên đăng nhập (Read Only) */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Tên đăng nhập</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                        <FontAwesomeIcon icon={faUserCircle} />
                      </span>
                      <input 
                        type="text" 
                        disabled 
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-100 text-gray-400 rounded-2xl text-sm font-medium cursor-not-allowed outline-none select-none" 
                        value={profile?.username || ''} 
                      />
                    </div>
                  </div>

                  {/* Họ và tên */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Họ và tên <span className="text-rose-500">*</span></label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 group-focus-within:text-primary">
                        <FontAwesomeIcon icon={faUser} />
                      </span>
                      <input 
                        type="text" 
                        name="fullName"
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 focus:border-primary focus:bg-white rounded-2xl text-sm font-medium outline-none transition-all duration-300" 
                        value={formData.fullName} 
                        onChange={handleInputChange}
                        required
                        placeholder="Nhập họ và tên"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Địa chỉ Email <span className="text-rose-500">*</span></label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                        <FontAwesomeIcon icon={faEnvelope} />
                      </span>
                      <input 
                        type="email" 
                        name="email"
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 focus:border-primary focus:bg-white rounded-2xl text-sm font-medium outline-none transition-all duration-300" 
                        value={formData.email} 
                        onChange={handleInputChange}
                        required
                        placeholder="name@example.com"
                      />
                    </div>
                  </div>

                  {/* Số điện thoại */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Số điện thoại</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                        <FontAwesomeIcon icon={faPhone} />
                      </span>
                      <input 
                        type="text" 
                        name="phone"
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 focus:border-primary focus:bg-white rounded-2xl text-sm font-medium outline-none transition-all duration-300" 
                        value={formData.phone} 
                        onChange={handleInputChange}
                        placeholder="Nhập 10 chữ số điện thoại"
                      />
                    </div>
                  </div>
                </div>

                {/* Hộp điều khiển Action */}
                <div className="flex justify-end pt-4 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-primary hover:bg-opacity-95 disabled:bg-gray-300 text-white font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-2xl shadow-lg shadow-primary/20 flex items-center gap-2.5 transition-all duration-300 cursor-pointer transform active:scale-95"
                  >
                    {saving ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> ĐANG LƯU...</>
                    ) : (
                      <><FontAwesomeIcon icon={faSave} /> LƯU THAY ĐỔI</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* =================== TAB 2: ĐỔI MẬT KHẨU HOÀN CHỈNH =================== */
            <div>
              <div className="mb-8">
                <h3 className="font-lora text-xl font-extrabold text-gray-800">Mật khẩu & Bảo mật</h3>
                <p className="text-gray-400 text-xs mt-1">Nên sử dụng mật khẩu mạnh dài tối thiểu 6 ký tự bao gồm chữ và số.</p>
              </div>

              <form onSubmit={handleSubmitPassword} className="space-y-6 max-w-2xl">
                {/* Mật khẩu cũ */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Mật khẩu hiện tại</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                      <FontAwesomeIcon icon={faKey} />
                    </span>
                    <input 
                      type="password" 
                      name="currentPassword"
                      className="w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 focus:border-primary focus:bg-white rounded-2xl text-sm font-medium outline-none transition-all duration-300"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Mật khẩu mới */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Mật khẩu mới</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                        <FontAwesomeIcon icon={faLock} />
                      </span>
                      <input 
                        type="password" 
                        name="newPassword"
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 focus:border-primary focus:bg-white rounded-2xl text-sm font-medium outline-none transition-all duration-300"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        placeholder="Tối thiểu 6 ký tự"
                        required
                      />
                    </div>
                  </div>

                  {/* Xác nhận mật khẩu mới */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wider ml-1">Xác nhận mật khẩu mới</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                        <FontAwesomeIcon icon={faLock} />
                      </span>
                      <input 
                        type="password" 
                        name="confirmPassword"
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 focus:border-primary focus:bg-white rounded-2xl text-sm font-medium outline-none transition-all duration-300"
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        placeholder="Nhập lại mật khẩu mới"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Hộp điều khiển Đổi mật khẩu */}
                <div className="flex justify-end pt-4 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-[#1e1e24] hover:bg-black disabled:bg-gray-300 text-white font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-2xl shadow-lg flex items-center gap-2.5 transition-all duration-300 cursor-pointer transform active:scale-95"
                  >
                    {saving ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> ĐANG CẬP NHẬT...</>
                    ) : (
                      <><FontAwesomeIcon icon={faLock} /> ĐỔI MẬT KHẨU</>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Profile;