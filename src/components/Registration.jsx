
import { toast } from 'react-toastify';

const Form = () => {
    const date = new Date().getFullYear();
	const handleSubmit = (e) => {
		e.preventDefault();

		// alert("Form submitted!\n" + JSON.stringify(form, null, 2));
        const firstName=e.target.firstName.value;
        console.log(firstName);

        const lastName=e.target.lastName.value;
        console.log(lastName);

        const email=e.target.email.value;
        console.log(email);

        const address=e.target.address.value;
        console.log(address);
        
        const datofBirth=e.target.dob.value;
        console.log(datofBirth);
        
        const password=e.target.password.value;
        console.log(password);

        const date = new Date().getFullYear()

        const input = "2009-07-10"
        const inputYear = new Date(input).getFullYear()
        if ((date-inputYear)<18){
            toast.error("under age")
        }
        console.log(date)
        console.log(inputYear)

        console.log("Age: ",date-inputYear)

     
        
        
	};

	return (
		<form
			onSubmit={handleSubmit}
			style={{
				maxWidth: 400,
				margin: "2rem auto",
				padding: 24,
				border: "1px solid #ddd",
				borderRadius: 12,
				background: "#fafafa",
			}}
		>
			<h2 style={{ textAlign: "center" }}>Registration Form</h2>
			<div style={{ marginBottom: 12 }}>
				<label>
					First Name
					<br />
					<input
						type="text"
						name="firstName"
						required
						style={{ width: "100%" }}
					/>
				</label>
			</div>
			<div style={{ marginBottom: 12 }}>
				<label>
					Last Name
					<br />
					<input
						type="text"
						name="lastName"
						required
						style={{ width: "100%" }}
					/>
				</label>
			</div>
			<div style={{ marginBottom: 12 }}>
				<label>
					Email
					<br />
					<input type="email" name="email" required style={{ width: "100%" }} />
				</label>
			</div>
			<div style={{ marginBottom: 12 }}>
				<label>
					Address
					<br />
					<input
						type="text"
						name="address"
						required
						style={{ width: "100%" }}
					/>
				</label>
			</div>
			<div style={{ marginBottom: 12 }}>
				<label>
					Date of Birth
					<br />
					<input type="date" name="dob" required style={{ width: "100%" }} />
				</label>
			</div>
			<div style={{ marginBottom: 16 }}>
				<label>
					Password
					<br />
					<input
						type="password"
						name="password"
						    required
						style={{ width: "100%" }}
					/>
				</label>
			</div>
			<button
				type="submit"
				style={{ width: "100%", padding: 10, fontWeight: "bold" }}
			>
				Submit
			</button>
		</form>
	);
};

export default Form;
