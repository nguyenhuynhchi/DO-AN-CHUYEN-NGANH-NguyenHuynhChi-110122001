import React from "react";
import Feed from "./Feed";

export default function FriendDetail({ user, tab }) {

   const renderActions = () => {
      const btnBase = `w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200 shadow-sm active:scale-[0.95] text-center mb-2`;

      if (user.relationshipStatus === "IS_FRIENDS_WITH") {
         return (
            <div className="flex flex-col w-full mt-6">
               <div className={`${btnBase} bg-emerald-100 text-emerald-700`}>Bạn bè</div>
               <div className={`${btnBase} bg-sky-500 text-white hover:bg-sky-600 cursor-pointer`}>Nhắn tin</div>
            </div>
         );
      }
      return (
         <div className={`${btnBase} bg-blue-600 text-white hover:bg-blue-700 mt-6 cursor-pointer`}>
            Thêm bạn bè
         </div>
      );
   };

   return (
      <div className="w-full flex flex-row gap-6 items-start px-10 py-8 bg-[#d0e7ff] min-h-screen">
         
         {/* ===== PHẦN 1: CARD THÔNG TIN (CỐ ĐỊNH TẠI CHỖ) ===== */}
         {/* Thêm h-fit để aside không bị kéo giãn, giúp sticky có tác dụng */}
         <aside className="w-[280px] sticky top-1 shrink-0 h-fit">
            <div className="bg-white rounded-[40px] p-4 border border-slate-200 shadow-sm flex flex-col items-center">
               {/* Avatar */}
               <div className="mb-4">
                  <img
                     src={user.avatarUrl || "/default_user_avatar.png"}
                     alt="Avatar"
                     className="w-40 h-40 rounded-4xl object-cover border-4 border-white shadow-md"
                  />
               </div>

               {/* Name & Info */}
               <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">
                  {user.fullname}
               </h2>

               <div className="flex flex-col gap-3 text-sm text-slate-500 w-full border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-3">
                     <i className="fa-solid fa-cake-candles w-5 text-slate-400"></i>
                     <span>{user.dob || "Chưa cập nhật"}</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <i className="fa-solid fa-location-dot w-5 text-slate-400"></i>
                     <span>{user.city || "Chưa cập nhật"}</span>
                  </div>
               </div>

               {/* Buttons */}
               {renderActions()}
            </div>
         </aside>

         {/* ===== PHẦN 2: KHÔNG GIAN BÀI VIẾT (CÓ THỂ CUỘN) ===== */}
         <main className="flex-1">
            <div className="flex items-center gap-4 mb-8">
               <span className="text-xs font-black tracking-[0.2em] text-slate-400 uppercase">
                  BÀI VIẾT CỦA {user.fullname?.split(' ').pop()}
               </span>
               <div className="flex-1 h-px bg-slate-400"></div>
            </div>

            <div className="max-w-[700px] space-y-4">
               <Feed userId={user.userId} />
               
               {/* Thông báo kết thúc bài viết */}
               <div className="bg-white/50 rounded-2xl p-6 text-center text-slate-500 text-sm border border-white/20">
                  Bạn đã xem hết các bài viết 🥰
               </div>
            </div>
         </main>

      </div>
   );
}