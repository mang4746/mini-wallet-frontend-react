import { RegisterForm } from "../components";

function RegisterPage() {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <div className="card card-side bg-base-100 shadow-sm">
          <figure>
            <img
              src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
              alt="Movie" />
          </figure>
          <div className="card-body">
            <RegisterForm />
          </div>
        </div>
      </div>

    </>
  );
}

export default RegisterPage;
