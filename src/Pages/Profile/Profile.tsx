import { useContext, useEffect, useState } from "react";
import UserDatailsForm from "../../Components/LoginForm/UserDatailsForm/UserDatailsForm";
import { AuthContext } from "../../Context/AuthContext";

interface UserFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  birthDate: string;
}

interface User {
  id: string;
  firstName: string;
  email: string;
  image: string;
}

interface AuthContextType {
  userData: User | null;
  saveUserData: () => void;
}

export default function Profile() {
  const { userData } = useContext(AuthContext) as AuthContextType;
  const [userDetails, setUserDetails] = useState<UserFormData | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/users/${userData?.id}`);
        const data = await res.json();

        setUserDetails({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          age: data.age,
          birthDate: data.birthDate,
        });
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };

    if (userData?.id) {
      fetchUser();
    }
  }, [userData]);

  if (!userDetails) return <p className="text-center my-10">Loading...</p>;

  return (
    <UserDatailsForm
      title="Profile" // ✨ 1. تم تغيير العنوان ليكون مناسباً للعرض
      
      defaultValues={userDetails}
      readOnlyMode={true} // ✨ 2. تم تفعيل وضع القراءة فقط لإخفاء الزر وجعل الحقول غير قابلة للتعديل
    />
  );
}