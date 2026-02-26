import { RegisterForm } from "../components";

function RegisterPage() {
  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <div className="card card-side bg-base-100 shadow-sm">
          <figure className="w-0 md:w-120">
            <img
              src="https://static.vecteezy.com/system/resources/previews/004/261/180/non_2x/account-login-line-icon-new-user-register-free-vector.jpg"
              alt="Register" />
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
