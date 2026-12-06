export default function CommunityName({ community }) {
  return (
    <>
      {community.flag ? (
        <span className="mr-2" aria-hidden="true">
          {community.flag}
        </span>
      ) : null}
      {community.name}
    </>
  );
}
