"use client";
import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { useRouter } from "next/navigation";

const FacebookLogin: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  // const navigate = useNavigate(); // 2. Khởi tạo điều hướng
  const router = useRouter();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Giả lập kiểm tra đăng nhập (Logic của bạn)
    if (email === "admin@gmail.com" && password === "123456") { {
      console.log('Đăng nhập thành công!');
      
      // 3. Điều hướng người dùng sang trang /main
         router.push("/");
    }}
  };
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col lg:flex-row items-center justify-center p-4">
      {/* Cột trái: Giới thiệu */}
      <div className="lg:w-1/2 lg:pr-12 text-center lg:text-left mb-8 lg:mb-0 max-w-md">
        <h1 className="text-[#1877f2] text-6xl font-bold mb-4">facebook</h1>
        <p className="text-2xl text-gray-800 leading-tight">
          Facebook giúp bạn kết nối và chia sẻ với mọi người trong cuộc sống của bạn.
        </p>
      </div>

      {/* Cột phải: Form đăng nhập */}
      <div className="lg:w-[400px] w-full max-w-md">
        <div className="bg-white p-4 rounded-lg shadow-xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Email hoặc số điện thoại"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-lg"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Mật khẩu"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-lg"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
              {/* <form onSubmit={handleSubmit} className="flex flex-col gap-4"> */}
       {/* Các ô input và button */}
            <button
              type="submit"
              className="bg-[#1877f2] text-white text-xl font-bold py-3 rounded-md hover:bg-blue-600 transition duration-200"
            >
              Đăng nhập
            </button>
    {/* </form> */}

            <div className="text-center">
              <a href="#" className="text-blue-600 text-sm hover:underline">Quên mật khẩu?</a>
            </div>
            
            <hr className="my-2" />
            
            <div className="flex justify-center">
              <button
                type="button"
                className="bg-[#42b72a] text-white text-md font-bold px-4 py-3 rounded-md hover:bg-[#36a420] transition duration-200"
              >
                Tạo tài khoản mới
              </button>
            </div>
          </form>
        </div>
        <p className="mt-6 text-center text-sm">
          <span className="font-bold hover:underline cursor-pointer">Tạo Trang</span> dành cho người nổi tiếng, thương hiệu hoặc doanh nghiệp.
        </p>
      </div>
    </div>
  );
};

export default FacebookLogin;
