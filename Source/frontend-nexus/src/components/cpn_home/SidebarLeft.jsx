import { useRef, useState, useEffect } from "react";
import { createPost } from "../../services/postService";
import LoadingModal from "../cpn_other/LoadingModal";
import Toast from "../cpn_other/Toast";
import { getMyInfo } from "../../services/userService.js";

export default function SidebarLeft() {
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const [tempFile, setTempFile] = useState(null);
  const [tempPreviewUrl, setTempPreviewUrl] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  const [textContent, setTextContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastType, setToastType] = useState("success");
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const response = await getMyInfo();
        setUserInfo(response.data.result);
      } catch (error) {
        console.error("Error fetching user info:", error);
      }
    };
    fetchInfo();
  }, []);

  const handleCreatePost = async () => {
    if (loading) return;
    setLoading(true);

    try {
      await createPost(textContent, selectedFile);
      setToastMsg("Đăng bài thành công!");
      setToastType("success");
    } catch (error) {
      setToastMsg("Đăng bài thất bại!");
      setToastType("error");
      setLoading(false);
    }
  };

  /* ===== Image handling ===== */

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setTempFile(file);
    setTempPreviewUrl(url);
    setShowPreviewModal(true);
  };

  const confirmImage = () => {
    setSelectedFile(tempFile);
    setPreviewUrl(tempPreviewUrl);

    setTempFile(null);
    setTempPreviewUrl(null);
    setShowPreviewModal(false);
  };

  const cancelImage = () => {
    if (tempPreviewUrl) URL.revokeObjectURL(tempPreviewUrl);
    setTempFile(null);
    setTempPreviewUrl(null);
    setShowPreviewModal(false);
  };

  const removeImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  return (
    <div
      className="
        w-[300px] h-screen flex flex-col gap-6 p-5
        bg-linear-to-b from-slate-50 via-slate-100 to-slate-50
        border-r border-slate-200
        shadow-[2px_0_12px_rgba(0,0,0,0.05)]
      "
    >
      {/* Composer */}
      <div className="rounded-2xl p-4 bg-linear-to-br from-white to-slate-50 border border-slate-200 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <img
            src={userInfo?.avatarUrl || "/default_user_avatar.png"}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-100 shadow-md"
          />
          <div>
            <p className="text-[14px] font-semibold text-slate-800">
              {userInfo?.fullname || "Người dùng"}
            </p>
          </div>
        </div>

        {/* Text */}
        <textarea
          className="
            text-[13px] w-full min-h-[100px] p-3 rounded-xl
            bg-slate-100 border border-slate-200
            focus:bg-white focus:border-indigo-300
            focus:outline-none
            text-slate-800 placeholder-slate-400
            resize-none
          "
          placeholder="Hãy chia sẻ điều gì đó thú vị..."
          value={textContent}
          onChange={(e) => setTextContent(e.target.value)}
        />

        {/* Preview nhỏ */}
        {previewUrl && (
          <div className="relative mt-4">
            <div
              onClick={removeImage}
              className="absolute top-2 right-2 w-7 h-7 bg-slate-900/60 text-white rounded-full flex items-center justify-center cursor-pointer hover:bg-red-500"
            >
              ✕
            </div>
            <img
              src={previewUrl}
              className="w-full max-h-[300px] object-cover rounded-xl border border-slate-200 shadow-md"
            />
          </div>
        )}

        {/* Toolbar */}
        <div className="flex justify-between items-center mt-5 pt-4 border-t border-slate-200">
          <div
            onClick={() => fileInputRef.current.click()}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center group-hover:bg-indigo-200">
              <img className="w-4 h-4" src="../../src/assets/icon_add_image.png" />
            </div>
          </div>

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />

          {(selectedFile || textContent.trim()) && (
            <div
              onClick={handleCreatePost}
              className={`px-6 py-2 rounded-full text-[13px] font-semibold text-white cursor-pointer transition
                ${loading
                  ? "bg-slate-400"
                  : "bg-linear-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700"
                }`}
            >
              {loading ? "Đang đăng..." : "Đăng bài"}
            </div>
          )}
        </div>
      </div>

      {/* Popup preview lớn */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
          <div className="bg-gray-300 rounded-2xl p-4 w-full max-w-md shadow-2xl">
            <img
              src={tempPreviewUrl}
              className="w-full max-h-[60vh] object-contain rounded-xl mb-4"
            />
            <div className="flex justify-end gap-3">
              <div
                onClick={cancelImage}
                className="px-4 py-2 rounded-full bg-slate-200 text-slate-700 hover:bg-slate-300"
              >
                Hủy
              </div>
              <div
                onClick={confirmImage}
                className="px-5 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700"
              >
                OK
              </div>
            </div>
          </div>
        </div>
      )}

      <LoadingModal open={loading} />
      <Toast message={toastMsg} type={toastType} onClose={() => setToastMsg("")} />
    </div>
  );
}
