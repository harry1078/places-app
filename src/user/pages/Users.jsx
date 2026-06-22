import UsersList from "../components/UsersList";

const Users = () => {
  const USERS = [
    {
      id: "u1",
      name: "Jane Doe",
      image:
        "https://images.pexels.com/photos/16870390/pexels-photo-16870390.jpeg",
      places: 5,
    },
    {
      id: "u2",
      name: "John Smith",
      image:
        "https://images.pexels.com/photos/31775611/pexels-photo-31775611.jpeg",
      places: 2,
    },
    {
      id: "u3",
      name: "Alex Rivera",
      image:
        "https://images.pexels.com/photos/29311263/pexels-photo-29311263.jpeg",
      places: 0,
    },
  ];

  return <UsersList items={USERS} />;
};

export default Users;
