import LoginForm from "../components/LoginForm";

function LoginPage() {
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

export default LoginPage;
