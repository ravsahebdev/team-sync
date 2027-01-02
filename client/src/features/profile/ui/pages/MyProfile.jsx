import { useEffect, useRef, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import useProfile from "../../hooks/useProfile";
import { addEmployee } from "../../../auth/state/authSlice";

import AccountInformation from "../components/AccountInformation";
import PersonalInformation from "../components/PersonalInformation";
import ProfileCard from "../components/ProfileCard";
import MyProfileSkeleton from "../components/MyProfileSkeleton";
import PageHeader from "../../../../shared/ui/components/PageHeader";

const MAX_AVATAR_DIMENSION = 512;
const MAX_PASSTHROUGH_GIF_BYTES = 500 * 1024;

const optimizeAvatarImage = (file) =>
  new Promise((resolve) => {
    if (file.type === "image/gif" && file.size <= MAX_PASSTHROUGH_GIF_BYTES) {
      resolve(file);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const scale = Math.min(
          1,
          MAX_AVATAR_DIMENSION / Math.max(img.width || 1, img.height || 1),
        );
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          resolve(file);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        const targetType = "image/webp";
        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(objectUrl);
            if (!blob || (blob.size >= file.size && file.size <= 1024 * 1024)) {
              resolve(file);
              return;
            }
            const mimeType = blob.type || "image/jpeg";
            const ext =
              mimeType === "image/webp"
                ? "webp"
                : mimeType === "image/png"
                  ? "png"
                  : "jpg";
            resolve(
              new File([blob], `avatar.${ext}`, {
                type: mimeType,
              }),
            );
          },
          targetType,
          0.85,
        );
      } catch {
        URL.revokeObjectURL(objectUrl);
        resolve(file);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });

const MyProfile = () => {
  const { employee, isLoading } = useSelector((store) => store.auth);

  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState(employee);
  const [uploading, setUploading] = useState(false);

  const [imagesReady, setImagesReady] = useState(false);
  const handleImagesReady = useCallback(() => {
    setImagesReady(true);
  }, []);

  const { mutateAsync } = useProfile();

  useEffect(() => {
    setProfile(employee);
  }, [employee]);

  const handleImageUpload = useCallback(
    async (event) => {
      const file = event.target.files?.[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        toast.error("Please select a valid image.");
        event.target.value = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be under 5MB.");
        event.target.value = "";
        return;
      }

      try {
        setUploading(true);

        const optimizedFile = await optimizeAvatarImage(file);
        const formData = new FormData();
        formData.append("avatar", optimizedFile);

        const response = await mutateAsync(formData);

        const updatedProfile = {
          ...employee,
          avatar: response.data.avatar,
        };

        setProfile(updatedProfile);
        dispatch(addEmployee(updatedProfile));

        toast.success("Profile picture updated successfully!");
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to upload profile picture.",
        );
      } finally {
        setUploading(false);
        event.target.value = "";
      }
    },
    [employee, mutateAsync, dispatch],
  );

  if (isLoading) return <MyProfileSkeleton />;
  if (!profile) return null;

  return (
    <div className="relative w-full">
      {!imagesReady && <MyProfileSkeleton />}

      <div
        className={
          imagesReady
            ? "w-full space-y-4 sm:space-y-5.5"
            : "invisible pointer-events-none absolute inset-0 w-full space-y-6"
        }
      >
        <PageHeader
          heading="My Profile"
          subtitle="View your personal information and account details."
        />

        <ProfileCard
          name={profile.name}
          avatar={profile.avatar}
          role={profile.role}
          department={profile.department}
          status={profile.status}
          fileInputRef={fileInputRef}
          uploading={uploading}
          handleImageUpload={handleImageUpload}
          onImagesReady={handleImagesReady}
        />

        <PersonalInformation
          name={profile.name}
          email={profile.email}
          department={profile.department}
          role={profile.role}
        />

        <AccountInformation
          employeeId={profile._id}
          createdAt={profile.createdAt}
          updatedAt={profile.updatedAt}
        />
      </div>
    </div>
  );
};

export default MyProfile;
