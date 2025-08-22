const Fallback = ({ type }) => {
  if (type === "loading") return <p>🔄 Loading...</p>;
  if (type === "error") return <p>❌ Something went wrong.</p>;
  return null;
};

export default Fallback;
