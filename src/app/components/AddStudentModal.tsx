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

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export default function AddStudentModal({ open, setOpen }: Props) {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<any>({});
  const [showError, setShowError] = useState(false);

  const [form, setForm] = useState<any>({
    firstName: "",
    lastName: "",
    gender: "",
    dob: "",
    aadharNo: "",

    fatherFirstName: "",
    fatherMiddleName: "",
    fatherLastName: "",

    motherFirstName: "",
    motherMiddleName: "",
    motherLastName: "",

    guardianName: "",
    mobile: "",
    email: "",
    address: "",
    previousSchool: "",

    birthCertificate: null,
    aadharPhoto: null,
    studentPhoto: null,
    leavingCertificate: null,
    marksheet: null,
    parentAadhar: null,
    addressProof: null,
  });

  const update = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const updateFile = (e: any, name: string) => {
    const file = e.target.files[0];

    if (!file) return;

    // check PDF
    if (file.type !== "application/pdf") {
      alert("Only PDF files allowed");
      e.target.value = "";
      return;
    }

    // check size (1MB = 1024 * 1024)
    if (file.size > 1024 * 1024) {
      alert("File size must be less than 1MB");
      e.target.value = "";
      return;
    }

    setForm({ ...form, [name]: file });
  };

  const validate = () => {
    let err: any = {};

    if (step === 1) {
      if (!form.firstName) err.firstName = "First Name is required";
      if (!form.lastName) err.lastName = "Last Name is required";
      if (!form.gender) err.gender = "Gender is required";
      if (!form.dob) err.dob = "DOB is required";
      if (!form.aadharNo) err.aadharNo = "Aadhar Number is required";
    }

    if (step === 2) {
      if (!form.fatherFirstName) err.fatherFirstName = "Father First Name is required";
      if (!form.fatherMiddleName) err.fatherMiddleName = "Father Middle Name is required";
      if (!form.fatherLastName) err.fatherLastName = "Father Last Name is required";

      if (!form.motherFirstName) err.motherFirstName = "Mother First Name is required";
      if (!form.motherMiddleName) err.motherMiddleName = "Mother Middle Name is required";
      if (!form.motherLastName) err.motherLastName = "Mother Last Name is required";
    }

    if (step === 3) {
      if (!form.guardianName) err.guardianName = "Guardian Name is required";
    }

    if (step === 4) {
      if (!form.mobile) err.mobile = "Mobile is required";
      if (!form.email) err.email = "Email is required";
      if (!form.address) err.address = "Address is required";
    }

    if (step === 5) {
      if (!form.previousSchool) err.previousSchool = "Previous School is required";
    }

    if (step === 6) {
      if (!form.birthCertificate) err.birthCertificate = "Birth Certificate is required";
      if (!form.aadharPhoto) err.aadharPhoto = "Aadhar Card is required";
      if (!form.studentPhoto) err.studentPhoto = "Student Photo is required";
      if (!form.leavingCertificate) err.leavingCertificate = "Leaving Certificate is required";
      if (!form.marksheet) err.marksheet = "Marksheet is required";
      if (!form.parentAadhar) err.parentAadhar = "Parent Aadhar is required";
      if (!form.addressProof) err.addressProof = "Address Proof is required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const next = () => {
    setShowError(true);
    if (validate()) {
      setStep(step + 1);
      setShowError(false);
    }
  };

  const back = () => setStep(step - 1);

  const submit = () => {
    setShowError(true);
    if (!validate()) return;
    alert("Student Added Successfully ✅");
    setOpen(false);
    setStep(1);
  };

  const error = (name: string) =>
    showError && errors[name] ? (
      <p className="text-red-500 text-xs mb-2">{errors[name]}</p>
    ) : null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Student (Step {step}/6)</DialogTitle>
        </DialogHeader>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-3">
            First Name
            <Input name="firstName" value={form.firstName} onChange={update}/>
            {error("firstName")}

            Last Name
            <Input name="lastName" value={form.lastName} onChange={update}/>
            {error("lastName")}

            Gender
            <Select value={form.gender} onValueChange={(v) => setForm({ ...form, gender: v })}>
              <SelectTrigger><SelectValue placeholder="Gender" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="MALE">Male</SelectItem>
                <SelectItem value="FEMALE">Female</SelectItem>
              </SelectContent>
            </Select>
            {error("gender")}

            DOB
            <Input type="date" name="dob" value={form.dob} onChange={update}/>
            {error("dob")}

            Aadhar Number
            <Input name="aadharNo" value={form.aadharNo} onChange={update}/>
            {error("aadharNo")}
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-3">
            Father First Name
            <Input name="fatherFirstName" value={form.fatherFirstName} onChange={update}/>
            {error("fatherFirstName")}

            Father Middle Name
            <Input name="fatherMiddleName" value={form.fatherMiddleName} onChange={update}/>
            {error("fatherMiddleName")}

            Father Last Name
            <Input name="fatherLastName" value={form.fatherLastName} onChange={update}/>
            {error("fatherLastName")}

            Mother First Name
            <Input name="motherFirstName" value={form.motherFirstName} onChange={update}/>
            {error("motherFirstName")}

            Mother Middle Name
            <Input name="motherMiddleName" value={form.motherMiddleName} onChange={update}/>
            {error("motherMiddleName")}

            Mother Last Name
            <Input name="motherLastName" value={form.motherLastName} onChange={update}/>
            {error("motherLastName")}
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-3">
            Guardian Name
            <Input name="guardianName" value={form.guardianName} onChange={update}/>
            {error("guardianName")}
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="space-y-3">
            Mobile
            <Input name="mobile" value={form.mobile} onChange={update}/>
            {error("mobile")}

            Email
            <Input name="email" value={form.email} onChange={update}/>
            {error("email")}

            Address
            <Input name="address" value={form.address} onChange={update}/>
            {error("address")}
          </div>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <div className="space-y-3">
            Previous School
            <Input name="previousSchool" value={form.previousSchool} onChange={update}/>
            {error("previousSchool")}
          </div>
        )}

        {/* STEP 6 */}
        {step === 6 && (
          <div className="space-y-3">
            Birth Certificate
            <Input type="file" accept="application/pdf" onChange={(e)=>updateFile(e,"birthCertificate")} />
            {error("birthCertificate")}

            Aadhar Card
            <Input type="file" accept="application/pdf" onChange={(e)=>updateFile(e,"aadharPhoto")} />
            {error("aadharPhoto")}

            Student Photo
            <Input type="file" accept="application/pdf" onChange={(e)=>updateFile(e,"studentPhoto")} />
            {error("studentPhoto")}

            Leaving Certificate
            <Input type="file" accept="application/pdf" onChange={(e)=>updateFile(e,"leavingCertificate")} />
            {error("leavingCertificate")}

            Marksheet
            <Input type="file" accept="application/pdf" onChange={(e)=>updateFile(e,"marksheet")} />
            {error("marksheet")}

            Parent Aadhar
            <Input type="file" accept="application/pdf" onChange={(e)=>updateFile(e,"parentAadhar")} />
            {error("parentAadhar")}

            Address Proof
            <Input type="file" accept="application/pdf" onChange={(e)=>updateFile(e,"addressProof")} />
            {error("addressProof")}
          </div>
        )}

        <div className="flex justify-between mt-4">
          {step > 1 && <Button onClick={back}>Back</Button>}
          {step < 6 ? <Button onClick={next}>Next</Button> : <Button onClick={submit}>Submit</Button>}
        </div>
      </DialogContent>
    </Dialog>
  );
}