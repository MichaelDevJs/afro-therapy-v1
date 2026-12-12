export const voteNotice = "Voting shows demand. It does not guarantee that an artist will be booked.";

export default function VoteNotice() {
  return (
    <p className="max-w-2xl border border-plum/30 bg-cream px-4 py-3 text-sm leading-relaxed">{voteNotice}</p>
  );
}
