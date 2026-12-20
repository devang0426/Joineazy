import { Link } from "react-router";
import BlockStage from "./blocks/BlockStage.jsx";
import Logo from "./Logo.jsx";

// The login and register pages: the form on one side, the blocks on the other.
export default function AuthLayout({ title, formation, children }) {
  return (
    <div className="min-h-svh md:grid md:grid-cols-2">
      <div className="flex flex-col bg-accent px-5 py-4 text-chalk md:px-10 md:py-6">
        <Link to="/" className="self-start">
          <Logo />
        </Link>
        <BlockStage formation={formation} className="mx-auto h-40 w-full max-w-xl py-2 md:h-auto md:flex-1" />
      </div>
      <main className="mx-auto w-full max-w-md self-center px-5 py-10">
        <h1 className="mb-6 text-4xl leading-none font-extrabold tracking-tight">{title}</h1>
        {children}
      </main>
    </div>
  );
}
