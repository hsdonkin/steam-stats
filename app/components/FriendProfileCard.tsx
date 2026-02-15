import Avatar from "./Avatar";
import ProfileState from "./ProfileState";
import "./FriendProfileCard.css";

export default function FriendProfileCard({ friend }) {
  return (
    <div className="friend-profile-card">
      <Avatar src={friend.avatar} />
      <div>{friend.personaname}</div>
      <ProfileState state={friend.personastate} />
    </div>
  );
}
