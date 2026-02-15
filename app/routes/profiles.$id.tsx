import { useEffect } from "react";
import {
  useLoaderData,
  useParams,
  type LoaderFunctionArgs,
} from "react-router";
import Avatar from "~/components/Avatar";
import FriendList from "~/components/FriendList";
import FriendProfileCard from "~/components/FriendProfileCard";
import ProfileState from "~/components/ProfileState";

// data fetching
export async function loader({ request, params }: LoaderFunctionArgs) {
  const STEAM_API_KEY = process.env.STEAM_API_KEY;

  const { id } = params;
  const { response } = await fetch(
    `http://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=${STEAM_API_KEY}&steamids=${id}`
  ).then((r) => r.json());
  const profile = response?.players?.[0];

  const friendsListData = await fetch(
    `http://api.steampowered.com/ISteamUser/GetFriendList/v0001/?key=${STEAM_API_KEY}&steamid=${id}&relationship=friend`
  ).then((r) => r.json());

  // this is gonna be a list of friend summaries
  const friends = [];

  for await (const friend of friendsListData.friendslist.friends) {
    const friendProfileSummaryData = await fetch(
      `http://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=${STEAM_API_KEY}&steamids=${friend.steamid}`
    ).then((r) => r.json());

    const friendProfile = friendProfileSummaryData.response.players[0];

    friends.push(friendProfile);
  }

  return { profile, friends };
}

export default function User() {
  const { profile, friends } = useLoaderData();

  console.log({ friends });

  return (
    <div>
      <h2>{profile.personaname}</h2>
      <Avatar src={profile.avatar} />
      <FriendList friends={friends} />
    </div>
  );
}
