export const useNavigate = () => vi.fn();
export const Link = ({ to, children }) => <a href={to}>{children}</a>;
export const MemoryRouter = ({ children }) => <div>{children}</div>;
