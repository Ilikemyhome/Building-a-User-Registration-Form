import RegistrationForm from "./RegistrationForm";

export default function App() {
    return (
        <div className="app" style={{ 
          
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          
         }}>
            <h1>Registration Form</h1>
            <RegistrationForm />
        </div>
    );
}