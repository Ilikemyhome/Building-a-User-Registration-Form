import {useEffect} from "react";
import {useForm} from "react-hook-form";



const STORAGE_KEY = "registration-draft";

export default function RegistrationForm() {
    const{
        register,
        handleSubmit,
        watch,
        formState: {errors, isSubmitting, isValid},
        reset,
        setValue,
    } = useForm({
        mode: "onChange",
        defaultValues: {
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
            role: "",
            terms: false,
        },
    });

    useEffect(() => {
        const input = document.getElementById("fullName");
        if (input) {
            input.focus();
        }
    }, []);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                Object.entries(parsed).forEach(([key, value]) => {
                    setValue(key, value, { shouldValidate: false, shouldDirty: false });
                });
            } catch (error) {
                console.error("Failed to parse stored registration data", error);
            }
        }
    
    }, [setValue]);


    const watched = watch();

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(watched));
    }, [watched]);

    const passwordValue = watch("password");
    const onSubmit = async(data) => {
        await new Promise((res) => setTimeout(res, 2000));
        console.log("Submitted: ", data)
        reset();
        localStorage.removeItem(STORAGE_KEY);

    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            style={{
                display: "flex", 
                flexDirection: "column", 
                gap: "1rem", 
                maxWidth: "400px",
                justifyContent: "center",
                
            }}
            noValidate
        >
            <div>
                <label htmlFor="fullName">Full Name</label>
                <input
                    id="fullName"
                    {...register("fullName", 
                        { required: "Full name is required",
                            minLength: { value: 3, message: "Minimum 3 characters" },
                         
                        })}
                />
                {errors.fullName && <p style={{ color: "red" }}>{errors.fullName.message}</p>}
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    {...register("email", 
                        { required: "Email is required",
                            pattern: { value:  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                            message: "Invalid email address" },
                        })}
                />
                {errors.email && <p style={{ color: "red" }}>{errors.email.message}</p>}
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    {...register("password", 
                        { required: "Password is required",
                            minLength: { value: 8, message: "Minimum 8 characters" },
                                validate: {
                                                                      
                                    upper: (v) => /[A-Z]/.test(v) || "Must contain uppercase",
                                    lower: (v) => /[a-z]/.test(v) || "Must contain lowercase",
                                    number: (v) => /[0-9]/.test(v) || "Must contain a number",
                                }                                
                        }
                    )}
                />
                {errors.password && <p style={{ color: "red" }}>{errors.password.message}</p>}
            </div>

            <div>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                    id="confirmPassword"
                    type="password"
                    {...register("confirmPassword", 
                        { required: "Please confirm your password",
                            validate: (v) => v === passwordValue || "Passwords do not match"
                        }
                    )}
                />
                {errors.confirmPassword && (
                    <p style={{ color: "red" }}>{errors.confirmPassword.message}</p>
                )}
            </div>

            <div>
                <label htmlFor="role">Role</label>
                <select id="role" {...register("role", { required: "Please select a role" })}>
                    <option value="">Select a role</option>
                    <option value="Developer">Developer</option>
                    <option value="Designer">Designer</option>
                    <option value="Product Manager">Product Manager</option>
                </select>
                {errors.role && <p style={{ color: "red" }}>{errors.role.message}</p>}
            </div>    
            <div>
                <label style={{ display: "flex", gap: "0.5rem" }}>
                    <input
                        type="checkbox"
                        {...register("terms", { required: "You must accept the terms",
                            validate: (v) => v === true || "You must accept the terms"
                         })}
                    />
                   <span>I accept the terms and conditions</span>
                </label>
                {errors.terms && <p style={{ color: "red" }}>{errors.terms.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting || !isValid}>
                {isSubmitting ? "Submitting..." : "Register"}
            </button>

                    
        </form>
    );
}