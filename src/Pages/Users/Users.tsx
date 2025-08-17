import axios from "axios";
import { useEffect, useState } from "react"
import { FaRegTrashAlt } from "react-icons/fa";
import { FiEdit3 } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { Button, Modal, ModalBody, ModalHeader } from "flowbite-react";

import { HiOutlineExclamationCircle } from "react-icons/hi";

export default function Users() {

  interface usersDetails {
    id: number;
    image: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    birthDate: string;
  }
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useState<number | null>(null);
  const [userData, setUserData] = useState< usersDetails | null>(null);
  const navigate = useNavigate()

  const handleShow = (user: usersDetails) => {
    setUserId(user.id);
    setUserData(user)
  };

  const [openModal, setOpenModal] = useState(false);



  const deleteUser = async () => {
    try {
      await axios.delete(`https://dummyjson.com/users/${userId}`);
      setUsers(users.filter((user: usersDetails) => user.id !== userId));
    } catch (error) {
      console.error(error); 
    }
  }
  
  const getUsers = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/users")
      setUsers(response?.data?.users)
    } catch (error) {
      console.log(error)
    }

  }
  useEffect(() => {
    getUsers()
  }, [])



  return (
    <>
      <div className="flex justify-between mx-6 my-4">
        <h3 className="font-bold text-3xl">Users List</h3>
        <Link to={"/dashboard/adduser"}>
          <button className="text-white font-medium cursor-pointer bg-amber-400 p-3 rounded-2xl">
            Add New User
          </button>
        </Link>
      </div>
      <hr className="text-gray-300" />
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y-2 divide-gray-200">
          <thead className="text-center">
            <tr className="*:font-medium *:text-gray-900">
              <th className="px-3 py-2 whitespace-nowrap">#</th>
              <th className="px-3 py-2 whitespace-nowrap">Profile</th>
              <th className="px-3 py-2 whitespace-nowrap">first name</th>
              <th className="px-3 py-2 whitespace-nowrap">last name</th>
              <th className="px-3 py-2 whitespace-nowrap">email</th>
              <th className="px-3 py-2 whitespace-nowrap">phone</th>
              <th className="px-3 py-2 whitespace-nowrap">birthdate</th>
              <th className="px-3 py-2 whitespace-nowrap">actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-center">
            {
              users.map((user: usersDetails) => (
                <tr key={user?.id} className="*:text-gray-900 *:first:font-medium ">
                  <td className="px-3 py-2 whitespace-nowrap">{user?.id}</td>
                  <td className="px-3 py-2 whitespace-nowrap"><img src={user?.image} alt="" className="w-6" /></td>
                  <td className="px-3 py-2 whitespace-nowrap">{user?.firstName}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{user?.lastName}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{user?.email}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{user?.phone}</td>
                  <td className="px-3 py-2 whitespace-nowrap">{user?.birthDate}</td>
                  <td className="px-3 py-2 whitespace-nowrap flex gap-4 items-center ">
                    <FiEdit3  onClick={()=> navigate(`/dashboard/updateuser/${user?.id}`)} size={20} className="text-amber-400 cursor-pointer" />
                    <FaRegTrashAlt onClick={()=> { setOpenModal(true); handleShow(user) }} size={20} className="text-red-700 cursor-pointer" />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} popup>
        <ModalHeader className="bg-amber-50" />
        <ModalBody className="bg-amber-50">
          <div className="text-center">
            <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-600 " />
            <h3 className="mb-5 text-lg font-normal text-gray-700 ">
              Are you sure you want to delete {userData?.firstName} {userData?.lastName} ?
            </h3>
            <div className="flex justify-center gap-4">
              <Button color="red" className="cursor-pointer" onClick={() => { setOpenModal(false); deleteUser() }}>
                Yes, I'm sure
              </Button>
              <Button color="alternative" className="!text-white cursor-pointer" onClick={() => setOpenModal(false)}>
                No, cancel
              </Button>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </>
  )
}
