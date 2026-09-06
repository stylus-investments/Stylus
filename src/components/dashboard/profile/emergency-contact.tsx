"use client";
import { StatusBadge } from '../ui/dashboard-ui';
import { Button } from "@/components/ui/button";
import { caller } from "@/app/_trpc/server";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { trpc } from "@/app/_trpc/client";
import { Label } from "@/components/ui/label";
import { cn, UploadButton } from "@/lib/utils";
import {
  CircleOff,
  Clock,
  CircleCheckBig,
  CalendarIcon,
  LoaderCircle,
  UploadCloud,
  CircleX,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProfileStatus } from "@prisma/client";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import Link from "next/link";

const EmergencyContact = ({
  contactInfo,
}: {
  contactInfo: Awaited<
    ReturnType<(typeof caller)["user"]["getCurrentUserInfo"]>
  >["emergency_contact"][0];
}) => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    mobile: "",
    age: "",
    front_id: "",
    back_id: "",
    birth_date: "",
  });

  const { mutateAsync, isPending } =
    trpc.user.updateUserContactInfo.useMutation({
      onSuccess: () => {
        router.refresh();
        toast.success(
          "Success! profile updated. Please wait for admin to verify this.",
        );
      },
      onError: (err) => {
        toast.error(err.message);
      },
    });

  const updateUserID = trpc.user.updateContactProfileID.useMutation({
    onError: (err) => {
      toast.error(err.message);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const updateOrCreateUserInfo = async (e: React.FormEvent) => {
    e.preventDefault();

    const {
      first_name,
      last_name,
      email,
      mobile,
      birth_date,
      front_id,
      back_id,
      age,
    } = formData;

    if (!first_name || first_name.length < 2)
      return toast.error("First name is invalid");
    if (!last_name || last_name.length < 2)
      return toast.error("Last name is invalid");
    if (!email || email.length < 2) return toast.error("Email is invalid");
    if (!mobile || mobile.length < 11)
      return toast.error("Phone number is invalid");
    if (!age) return toast.error("Age is required");
    if (!birth_date || birth_date.length < 2)
      return toast.error("Birthdate is invalid");
    if (!front_id) return toast.error("Upload a valid front ID");
    if (!back_id) return toast.error("Upload a valid back ID");

    await mutateAsync({
      ...formData,
      birth_date: new Date(birth_date).toISOString(),
    });
  };

  useEffect(() => {
    setFormData({
      first_name: contactInfo.first_name,
      last_name: contactInfo.last_name,
      email: contactInfo.email,
      mobile: contactInfo.mobile,
      age: contactInfo.age,
      front_id: contactInfo.front_id || "",
      back_id: contactInfo.back_id || "",
      birth_date: new Date(contactInfo.birth_date).toISOString(),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contactInfo]);

  const returnStatus = () => contactInfo?.status ? <StatusBadge status={contactInfo.status} /> : null;

  if (!contactInfo) return null;

  return (
    <form
      className="padding py-28 flex flex-col gap-7"
      onSubmit={updateOrCreateUserInfo}
    >
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link href={"/dashboard/profile"} className="hover:text-foreground">
              Profile
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Emergency Contact</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex flex-col gap-3 pb-2">
        <h1 className="text-3xl font-semibold">Emergency contact</h1>
        <div className="w-full flex flex-wrap items-center justify-between gap-y-3">
          <div className="text-muted-foreground">
            Manage your emergency contact information.
          </div>
          {returnStatus()}
        </div>
        {contactInfo.verification_message && (
          <div className="w-full flex items-center gap-3 bg-destructive text-white px-3 mt-2 py-2 rounded-lg">
            <CircleX size={30} className="w-10" />
            <div>{contactInfo.verification_message}</div>
          </div>
        )}
      </div>
      <div className="dashboard-form-section grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 w-full">
        <div className="md:col-span-2 border-b pb-4"><h2 className="text-base font-semibold">Personal details</h2><p className="mt-1 text-sm text-muted-foreground">Use the details shown on your contact’s identity document.</p></div>
        <div className="flex flex-col w-full  gap-2">
          <Label>Full name</Label>
          <div className="w-full flex items-center gap-3">
            <Input
              required
              id="first_name" name="first_name" aria-label="First name" placeholder="First name" autoComplete="given-name"
              className="w-full"
              value={formData.first_name}
              onChange={handleChange}
            />
            <Input
              required
              id="last_name" name="last_name" aria-label="Last name" placeholder="Last name" autoComplete="family-name"
              className="w-full"
              value={formData.last_name}
              onChange={handleChange}
            />
          </div>
          <small className="text-muted-foreground">
            Enter your full name as it appears on your  official documents.
          </small>
        </div>
        <div className="flex flex-col w-full  gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            readOnly={
              contactInfo.email &&
              contactInfo.status === ProfileStatus["INCOMPLETE"]
                ? true
                : false
            }
            required
            type="email"
            id="email" name="email" aria-label="Email address" placeholder="Email address" autoComplete="email"
            className="w-full"
            value={formData.email}
            onChange={handleChange}
          />
          <small className="text-muted-foreground">
            This is your linked email address.
          </small>
        </div>
        <div className="flex flex-col w-full  gap-2">
          <Label htmlFor="age">Age</Label>
          <Input
            required
            type="number"
            id="age" name="age" aria-label="Age" placeholder="Age" autoComplete="off"
            className="w-full"
            value={formData.age}
            onChange={handleChange}
          />
          <small className="text-muted-foreground">
            Used to verify your contact’s details.
          </small>
        </div>
        <div className="flex flex-col w-full  gap-2">
          <Label htmlFor="mobile">Phone number</Label>
          <Input
            required
            id="mobile" name="mobile" aria-label="Phone number" placeholder="Phone number" autoComplete="tel"
            className="w-full"
            value={formData.mobile}
            onChange={handleChange}
          />
          <small className="text-muted-foreground">
            This is your linked phone number for emergency contact verification.
          </small>
        </div>

        {contactInfo.status !== ProfileStatus.VERIFIED && (
          <div className="flex flex-col gap-3 w-full rounded-xl border border-dashed bg-background/50 p-4">
            <div className="w-full flex items-center justify-between">
              <Label>Identity document · front</Label>
              {(contactInfo.status === ProfileStatus["INCOMPLETE"] ||
                contactInfo.status === ProfileStatus["INVALID"]) &&
                formData.front_id && (
                  <Button
                    type="button"
                    variant={"secondary"}
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, front_id: "" }))
                    }
                  >
                    Replace image
                  </Button>
                )}
            </div>
            <UploadButton
              className={`w-40 ${formData.front_id && "hidden"}`}
              endpoint="profileIdUploader"
              onClientUploadComplete={async (res) => {
                // Do something with the response
                if (res) {
                  updateUserID.mutate({
                    front_id: res[0].url,
                  });
                  setFormData((prev) => ({ ...prev, front_id: res[0].url }));
                  toast.success("Success! Front ID Uploaded");
                }
              }}
              content={{
                button(props) {
                  if (props.ready)
                    return (
                      <div className="w-40 h-ful flex items-center gap-2 h-full bg-secondary justify-center">
                        <UploadCloud size={18} />
                        Upload
                      </div>
                    );

                  return (
                    <Button variant={"secondary"} type="button">
                      <LoaderCircle size={18} className="animate-spin" />
                    </Button>
                  );
                },
              }}
              onUploadError={(error: Error) => {
                toast.error(error.message);
              }}
              appearance={{
                button: "bg-muted text-foreground w-auto",
                allowedContent: "hidden",
              }}
            />
            {formData.front_id && (
              <Image
                src={formData.front_id}
                alt="Front ID"
                width={500}
                height={200}
                className="w-full rounded-xl border bg-background h-48 object-contain"
              />
            )}
            <small className="text-muted-foreground">
              Please provide the front of your ID for identity verification.
            </small>
          </div>
        )}
        {contactInfo.status !== ProfileStatus["VERIFIED"] && (
          <div className="flex flex-col gap-3 w-full rounded-xl border border-dashed bg-background/50 p-4">
            <div className="flex w-full items-center justify-between">
              <Label>Identity document · back</Label>
              {(contactInfo.status === ProfileStatus["INCOMPLETE"] ||
                contactInfo.status === ProfileStatus["INVALID"]) &&
                formData.back_id && (
                  <Button
                    type="button"
                    variant={"secondary"}
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, back_id: "" }))
                    }
                  >
                    Replace image
                  </Button>
                )}
            </div>
            <UploadButton
              className={`w-40 ${formData.back_id && "hidden"}`}
              endpoint="profileIdUploader"
              onClientUploadComplete={async (res) => {
                // Do something with the response
                if (res) {
                  updateUserID.mutate({
                    back_id: res[0].url,
                  });
                  setFormData((prev) => ({ ...prev, back_id: res[0].url }));
                  toast.success("Success! Back ID Uploaded");
                }
              }}
              content={{
                button(props) {
                  if (props.ready)
                    return (
                      <div className="w-40 h-ful flex items-center gap-2 h-full bg-secondary justify-center">
                        <UploadCloud size={18} />
                        Upload
                      </div>
                    );

                  return (
                    <Button variant={"secondary"} type="button">
                      <LoaderCircle size={18} className="animate-spin" />
                    </Button>
                  );
                },
              }}
              onUploadError={(error: Error) => {
                toast.error(error.message);
              }}
              appearance={{
                button: "bg-muted text-foreground w-auto",
                allowedContent: "hidden",
              }}
            />
            {formData.back_id && (
              <Image
                src={formData.back_id}
                alt="Back ID"
                width={500}
                height={200}
                className="w-full rounded-xl border h-48 object-contain bg-background"
              />
            )}
            <small className="text-muted-foreground">
              Please provide the back of your ID for identity verification.
            </small>
          </div>
        )}
      </div>

      <div className="dashboard-form-section w-full flex items-end gap-5 flex-col md:gap-8 md:flex-row">
        <div className="flex flex-col w-full  gap-2">
          <Label htmlFor="birth_date">Date of birth</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                type="button" aria-label="Choose date of birth"
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !formData.birth_date && "text-muted-foreground",
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {formData.birth_date ? (
                  new Date(formData.birth_date).toDateString()
                ) : (
                  <span>Select your birth date</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                fromYear={1960}
                captionLayout="dropdown-buttons"
                toYear={new Date().getFullYear()}
                mode="single"
                selected={new Date(formData.birth_date)}
                onSelect={(date) => {
                  if (date) {
                    setFormData((prev) => ({
                      ...prev,
                      birth_date: date.toISOString(),
                    }));
                  }
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <small className="text-muted-foreground">
            Emergency contact birthdate helps us verify your identity.
          </small>
        </div>
        {(contactInfo.status === ProfileStatus.INCOMPLETE ||
          contactInfo.status === ProfileStatus.INVALID) && (
          <Button disabled={isPending} className="w-full md:max-w-96">
            {isPending ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : (
              "Save changes"
            )}
          </Button>
        )}
      </div>
    </form>
  );
};

export default EmergencyContact;
