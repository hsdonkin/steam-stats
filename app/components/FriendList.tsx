import FriendProfileCard from "./FriendProfileCard";
import "./FriendList.css";

export default function FriendList({ friends }) {
  return (
    <div className="friend-list">
      {friends.map((friend) => {
        return <FriendProfileCard friend={friend} />;
      })}
    </div>
  );
}
