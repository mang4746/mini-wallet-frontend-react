import { LoginForm } from "../components";

export default function LoginPage() {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <div className="card w-96 bg-base-100 shadow-sm">
          <div className="card-body">
            <LoginForm />
          </div>
        </div>
      </div>
    </>
  );
}