import "./ProfileState.css";

type ProfileStateProps = {
  state: number;
};

export default function ProfileState({ state }: ProfileStateProps) {
  if (state === 0)
    return <div className="profile-state profile-state--offline"></div>;
  if (state === 1)
    return <div className="profile-state profile-state--online"></div>;
  if (state === 2)
    return <div className="profile-state profile-state--busy"></div>;
  if (state === 3)
    return <div className="profile-state profile-state--away"></div>;
  if (state === 4)
    return <div className="profile-state profile-state--snooze"></div>;
  if (state === 5)
    return (
      <div className="profile-state profile-state--looking-to-trade"></div>
    );
}
