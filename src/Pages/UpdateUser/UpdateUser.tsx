

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import UserDatailsForm from "../../Components/LoginForm/UserDatailsForm/UserDatailsForm";

interface UserFormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    age: number;
    birthDate: string;
}

export default function UpdateUser() {
    const { id } = useParams();
    const [userData, setUserData] = useState<UserFormData | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(`https://dummyjson.com/users/${id}`);
                const data = res.data;
               

                setUserData({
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

        fetchUser();
    }, [id]);

    if (!userData) return <p className="text-center my-10">Loading...</p>;

    return (
        <UserDatailsForm
            title="Update User"
            btnText="Save"
            defaultValues={userData}
            userId={id}
        />
    );
}
