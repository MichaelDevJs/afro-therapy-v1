import CommunityName from "@/components/CommunityName";
import { communities } from "@/lib/communities";

export default function CommunityChoices({ selected, onToggle, legend = "Sounds you want, optional" }) {
  return (
    <fieldset>
      <legend className="text-xs uppercase tracking-[0.18em]">{legend}</legend>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {communities.map((community) => (
          <label key={community.id} className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              className="mt-1"
              checked={selected.includes(community.id)}
              onChange={() => onToggle(community.id)}
            />
            <CommunityName community={community} />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
