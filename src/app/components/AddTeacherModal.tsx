import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Label } from "./ui/label";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export default function AddTeacherModal({ open, setOpen }: Props) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<any>({});

  const [form, setForm] = useState<any>({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    password: "",
    mobile: "",
    gender: "",
    dob: "",

    street: "",
    city: "",
    state: "",
    pincode: "",

    subject: "",
    assignedClass: "",
    previousSchool: "",
    yearsOfExperience: "",
    joiningDate: "",
    role: "TEACHER",

    degreeType: "",
    customDegreeName: "",

    aadharNo: "",
    panNo: "",

    aadharPhoto: null,
    panPhoto: null,
    degreeCertificate: null,
    resume: null,
    resignationLetter: null,
  });

  // ✅ RESET FUNCTION (NEW)
  const resetForm = () => {
    setForm({
      firstName: "",
      middleName: "",
      lastName: "",
      email: "",
      password: "",
      mobile: "",
      gender: "",
      dob: "",

      street: "",
      city: "",
      state: "",
      pincode: "",

      subject: "",
      assignedClass: "",
      previousSchool: "",
      yearsOfExperience: "",
      joiningDate: "",
      role: "TEACHER",

      degreeType: "",
      customDegreeName: "",

      aadharNo: "",
      panNo: "",

      aadharPhoto: null,
      panPhoto: null,
      degreeCertificate: null,
      resume: null,
      resignationLetter: null,
    });

    setErrors({});
    setStep(1);
  };

  const update = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateFile = (e: any, name: string) => {
    setForm({ ...form, [name]: e.target.files[0] });
  };

  const validate = () => {
    let err: any = {};

    if (step === 1) {
      if (!form.firstName) err.firstName = "First Name is required";
      if (!form.lastName) err.lastName = "Last Name is required";
      if (!form.middleName) err.middleName = "Middle Name is required";

      if (!form.email) err.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        err.email = "Invalid email";

      if (!form.password) err.password = "Password is required";
      else if (form.password.length < 8)
        err.password = "Minimum 8 characters";

      if (!form.mobile) err.mobile = "Mobile Number is required";
      else if (!/^[0-9]{10}$/.test(form.mobile))
        err.mobile = "Must be 10 digits";

      if (!form.gender) err.gender = "Gender is required";
      if (!form.dob) err.dob = "Date Of Birth is required";
    }

    if (step === 2) {
      if (!form.pincode) err.pincode = "Pincode is required";
    }

    if (step === 3) {
      if (!form.subject) err.subject = "Subject is required";
      if (!form.joiningDate)
        err.joiningDate = "Joining Date is required";
    }

    if (step === 4) {
      if (!form.degreeType)
        err.degreeType = "Degree Type is required";

      if (form.degreeType === "OTHER" && !form.customDegreeName)
        err.customDegreeName = "Custom Degree is required";
    }

    if (step === 5) {
  if (!form.aadharNo)
    err.aadharNo = "Aadhar Number is required";
  else if (!/^[0-9]{12}$/.test(form.aadharNo))
    err.aadharNo = "Aadhar must be exactly 12 digits";

  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  if (!form.panNo) err.panNo = "PAN Number is required";
  else if (!panRegex.test(form.panNo))
    err.panNo = "Invalid PAN format (ABCDE1234F)";
}

    if (step === 6) {
  
  const validatePDF = (file: File | null) => {
    if (!file) return "Required";

    if (file.type !== "application/pdf")
      return "Only PDF allowed";

    if (file.size > 1 * 1024 * 1024)
      return "File must be less than 1MB";

    return null;
  };

  let a = validatePDF(form.aadharPhoto);
  if (a) err.aadharPhoto = a;

  let b = validatePDF(form.panPhoto);
  if (b) err.panPhoto = b;

  let c = validatePDF(form.degreeCertificate);
  if (c) err.degreeCertificate = c;

  let d = validatePDF(form.resume);
  if (d) err.resume = d;

  // resignationLetter is optional → no validation
}

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    setStep(step + 1);
  };

  const back = () => setStep(step - 1);

  const submit = () => {
    if (!validate()) return;

    alert("Teacher Added Successfully ✅");
    resetForm(); // ✅ reset after submit
    setOpen(false);
  };

  const error = (name: string) =>
    errors[name] && (
      <p className="text-red-500 text-xs mt-1">{errors[name]}</p>
    );

  return (
    <Dialog
      open={open}
      onOpenChange={(val) => {
        if (!val) resetForm(); // ✅ FIX HERE
        setOpen(val);
      }}
    >
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Teacher (Step {step}/6)</DialogTitle>
        </DialogHeader>

        {/* STEP UI SAME AS BEFORE */}
        {/* (तुझा full UI जसाच्या तसा ठेवला आहे, इथे काहीही change नाही) */}

        {/* STEP 1 */}
        {step === 1 && (
  <div className="space-y-5">
    <h4 className="text-lg font-semibold border-b pb-2">
      Personal Information
    </h4>

    <div className="space-y-3">
      <div>
        <Label>First Name</Label>
        <Input
          name="firstName"
          placeholder="Enter first name"
          onChange={update}
        />
        {error("firstName")}
      </div>

      <div>
        <Label>Middle Name</Label>
        <Input
          name="middleName"
          placeholder="Enter middle name"
          onChange={update}
        />
        {error("middleName") }
      </div>

      <div>
        <Label>Last Name</Label>
        <Input
          name="lastName"
          placeholder="Enter last name"
          onChange={update}
        />
        {error("lastName")}
      </div>

      <div>
        <Label>Email</Label>
        <Input
          type="email"
          name="email"
          placeholder="example@gmail.com"
          onChange={update}
        />
        {error("email")}
      </div>

      <div>
        <Label>Password</Label>
        <Input
          type="password"
          name="password"
          placeholder="Enter password"
          onChange={update}
        />
        {error("password")}
      </div>

      <div>
        <Label>Mobile Number</Label>
        <Input
          name="mobile"
          placeholder="Enter 10 digit mobile number"
          onChange={update}
        />
        {error("mobile")}
      </div>

      <div>
        <Label>Gender</Label>
        <Select
          onValueChange={(v) => setForm({ ...form, gender: v })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select Gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="MALE">Male</SelectItem>
            <SelectItem value="FEMALE">Female</SelectItem>
            <SelectItem value="OTHER">Other</SelectItem>
          </SelectContent>
        </Select>
        {error("gender")}
      </div>

      <div>
        <Label>Date Of Birth</Label>
        <Input
          type="date"
          name="dob"
          onChange={update}
        />
        {error("dob")}
      </div>
    </div>
  </div>
)}

        {/* बाकी steps तसंच ठेव (no change) */}

        

        {step === 2 && (
  <div className="space-y-5">
    <h4 className="text-lg font-semibold border-b pb-2">
      Address Information
    </h4>
          <Label>Street</Label>


    <Input name="street" placeholder="Street Address" onChange={update}/>
          <Label>City</Label>

    <Input name="city" placeholder="City" onChange={update}/>
          <Label>State</Label>

    <Input name="state" placeholder="State" onChange={update}/>

    <div>
      <Label>Pincode</Label>
      <Input name="pincode" placeholder="Enter pincode" onChange={update}/>
      {error("pincode")}
    </div>
  </div>
)}

        {step === 3 && (
  <div className="space-y-5">
    <h4 className="text-lg font-semibold border-b pb-2">
      Professional Details
    </h4>

    <div>
      <Label>Subject</Label>
      <Input name="subject" placeholder="Subject name" onChange={update}/>
      {error("subject")}
    </div>
          <Label>Assigned Class</Label>


    <Input name="assignedClass" placeholder="Assigned Class" onChange={update}/>
          <Label>Previous School</Label>

    <Input name="previousSchool" placeholder="Previous School" onChange={update}/>

    <div>
      <Label>Joining Date</Label>
      <Input type="date" name="joiningDate" onChange={update}/>
      {error("joiningDate")}
    </div>
  </div>
)}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="space-y-3">
            <h4>Education</h4>

            <Label>Degree Type</Label>
            <Select onValueChange={(v)=>setForm({...form,degreeType:v})}>
              <SelectTrigger><SelectValue placeholder="Select"/></SelectTrigger>
              <SelectContent>
                <SelectItem value="B.Ed">B.Ed</SelectItem>
                <SelectItem value="M.Ed">M.Ed</SelectItem>
                <SelectItem value="OTHER">Other</SelectItem>
              </SelectContent>
            </Select>
            {error("degreeType")}

            {form.degreeType==="OTHER" && (
              <>
                <Label>Custom Degree</Label>
                <Input name="customDegreeName" onChange={update}/>
                {error("customDegreeName")}
              </>
            )}
          </div>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <div className="space-y-3">
            <h4>Identity</h4>

            <Label>Aadhar Number</Label>
            <Input name="aadharNo" onChange={update}/>
            {error("aadharNo")}

            <Label>PAN Number</Label>
            <Input name="panNo" onChange={update}/>
            {error("panNo")}
          </div>
        )}

      {/* STEP 6 */}
{step === 6 && (
  <div className="space-y-5">
    <h4 className="text-lg font-semibold border-b pb-2">
      Upload Documents
    </h4>

    <div>
      <Label>Aadhar Photo (PDF)</Label>
      <Input
        type="file"
        accept="application/pdf"
        onChange={(e) => updateFile(e, "aadharPhoto")}
      />
      {error("aadharPhoto")}
    </div>

    <div>
      <Label>PAN Photo (PDF)</Label>
      <Input
        type="file"
        accept="application/pdf"
        onChange={(e) => updateFile(e, "panPhoto")}
      />
      {error("panPhoto")}
    </div>

    <div>
      <Label>Degree Certificate (PDF)</Label>
      <Input
        type="file"
        accept="application/pdf"
        onChange={(e) => updateFile(e, "degreeCertificate")}
      />
      {error("degreeCertificate")}
    </div>

    <div>
      <Label>Resume (PDF)</Label>
      <Input
        type="file"
        accept="application/pdf"
        onChange={(e) => updateFile(e, "resume")}
      />
      {error("resume")}
    </div>
  </div>
)}
        <div className="flex justify-between mt-4">
          {step > 1 && <Button onClick={back}>Back</Button>}
          {step < 6 ? (
            <Button onClick={next}>Next</Button>
          ) : (
            <Button onClick={submit}>Submit</Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}