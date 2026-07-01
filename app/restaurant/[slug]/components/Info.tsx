import { convertToDisplayTime, Time } from "../../../utils/convertToDisplayTime";

const InfoRow = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="text-xs font-semibold uppercase tracking-eyebrow text-gold">
      {label}
    </p>
    <p className="mt-1 text-reg text-cream">{value}</p>
  </div>
);

const Info = ({
  openTime,
  closeTime,
  address,
  phone,
}: {
  openTime: string;
  closeTime: string;
  address: string | null;
  phone: string | null;
}) => {
  return (
    <div className="mt-6 grid gap-4 rounded-xl border border-line bg-panel2/40 p-5 sm:grid-cols-3">
      <InfoRow
        label="Hours"
        value={`${convertToDisplayTime(openTime as Time)} – ${convertToDisplayTime(
          closeTime as Time
        )}`}
      />
      {address && <InfoRow label="Address" value={address} />}
      {phone && <InfoRow label="Phone" value={phone} />}
    </div>
  );
};

export default Info;
