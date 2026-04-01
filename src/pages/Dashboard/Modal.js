import {
  MdArrowDropDown,
  MdPhoto,
  MdAddPhotoAlternate,
  MdCancel,
} from "react-icons/md";
import { FaVideo } from "react-icons/fa";
import { toast } from "react-toastify";
import { useState, useEffect, useRef } from "react";
import ReactLoading from "react-loading";

import Dropzone from "../../components/Dropzone";

function Modal({
  user,
  text = "",
  setText = (event) => {},
  setOpenModal = (event) => {},
  attachment = "",
  setAttachment = (event) => {},
  createNewPost = () => {},
  handleEditPost = () => {},
  isEditPost = false,
  imageEdit = null,
  setFormDataEdit = (event) => {},
  setImageEdit = (event) => {},
}) {
  // console.log("attachment", attachment);
  const textareaRef = useRef(null);
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"; // reset height
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px"; // auto resize
    }
  }, [text]);
  const [image, setImage] = useState(imageEdit);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(null);
  const [media, setMedia] = useState(imageEdit);

  const handleButton = () => {
    const finalFormData = formData || new FormData();
    finalFormData.append("privacy", privacy);

    if (isEditPost) {
    } else {
      createNewPost(finalFormData);
    }
    setText("");
    setOpenModal(false);
    setAttachment("");
    setFormData(null);
  };
  const [privacy, setPrivacy] = useState("public");
  return (
    <div className="fixed flex items-center justify-center w-screen h-screen dark:bg-black/50 bg-white/50 z-[200] top-0 left-0 ">
      <div
        className="z-[201] bg-none fixed w-full h-full top-0 right-0 "
        onClick={() => {
          if (!isEditPost) {
            setOpenModal(false);
          }
        }}
      ></div>
      <div className="mx-auto w-[90%] sm:w-[66%] md:w-[33%] bg-white dark:bg-[#242526] rounded-xl px-4 py-1 z-[202] box-shadow relative ">
        <MdCancel
          className="absolute top-4 right-6 text-[30px] opacity-50 hover:opacity-100 cursor-pointer transition-50 "
          onClick={() => {
            setOpenModal(false);
          }}
        />
        <div className="POST">
          <div className="font-extrabold py-4 text-xl text-center border-b-[1px] border-black/20 dark:border-white/20 ">
            {isEditPost ? "Sửa bài viết" : "Tạo bài viết"}
          </div>
          <div className="flex gap-x-2 py-4 items-center  ">
            <img
              src={user?.avatar}
              alt="userImage"
              className="w-10 h-10 rounded-full object-cover "
            />
            <div>
              <div className="text-[15px] font-semibold ">{user.fullName}</div>
              <select
                className="px-2 py-1 flex gap-x-0.5 items-center text-[12px] bg-[#E4E6EB] dark:bg-[#3A3B3C] rounded-lg mt-0.5 font-semibold scrollbar scrollbar-thumb-sky-200 scrollbar-track-gray-100 "
                value={privacy}
                onChange={(e) => setPrivacy(e.target.value)}
              >
                <option value="public">Công khai</option>
                <option value="friends">Bạn bè</option>
                <option value="private">Chỉ mình tôi</option>
              </select>
            </div>
          </div>
          <textarea
            ref={textareaRef}
            value={text}
            className={`input-modal style-3 bg-inherit focus:ring-0 focus:outline-none resize-none border-0 w-full placeholder:text-[#a0a0a1] ${
              text.length > 40 || attachment ? "text-[18px] " : "text-[22px]"
            } ${attachment ? "max-h-[100px]" : "max-h-[200px]"} relative`}
            placeholder={`${user.fullName}, bạn đang nghĩ gì thế?`}
            onChange={(e) => {
              setText(e.target.value);
            }}
          />

          {/* {attachment && (
            <div className="relative flex w-full h-[200px] rounded-md border dark:border-white/20 group ">
              {uploadImage()}
            </div>
          )} */}
          {attachment && (
            <div className="relative w-full rounded-md border dark:border-white/20 group">
              <Dropzone
                media={media}
                setMedia={setMedia}
                setAttachment={setAttachment}
                setFormData={setFormData}
              />
            </div>
          )}

          {!attachment && (
            <div className="flex items-center justify-between px-4 mt-1 border rounded-md dark:border-white/20 border-black/20 ">
              <div className="text-[15px] font-semibold ">Add to your post</div>
              <div className="flex  gap-x-4 items-center  py-2  ">
                <div
                  className="w-[35px] h-[35px]  rounded-full flex items-center justify-center dark:hover:bg-[#3A3B3C] px-1.5 cursor-pointer hover:bg-black/10 transition-20 "
                  onClick={() => {
                    setAttachment("image");
                  }}
                >
                  <MdPhoto className={`relative text-[#45bd62] text-[26px] `} />
                </div>
                <div
                  className="w-[35px] h-[35px]  rounded-full flex items-center justify-center dark:hover:bg-[#3A3B3C] px-1.5 cursor-pointer hover:bg-black/10 transition-20 "
                  onClick={() => {
                    toast("This function is updating...");
                  }}
                >
                  <FaVideo className="text-[#f3425f] text-[26px]" />
                </div>
              </div>
            </div>
          )}
          <button
            className={`w-full py-1.5 text-center rounded-[4px] font-semibold my-3 ${
              text
                ? "bg-[#3982E4] text-white "
                : "dark:bg-[#505151] dark:text-white/70 bg-[#3982E4] text-white "
            }`}
            // disabled={!text || loading}
            onClick={handleButton}
          >
            {isEditPost ? "Save" : "Post"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
