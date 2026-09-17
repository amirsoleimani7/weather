"use client";
import { MdClose } from "react-icons/md";
import { hideAll, showLogin } from "@/lib/features/LoginForm/LoginShowSlice";

import { useAppDispatch, useAppSelector } from "@/lib/hooks";

import { toast } from "@/components/ui/toast";
import React, { useEffect, useState } from "react";
import { isUserNameTaken } from "./api/users";

import * as EmailValidator from "email-validator";

import {
  passwordValidation,
  passwordStatus,
} from "./validation/formValidation";

export default function SignUp() {
  const SignUpSec = useAppSelector((state) => state.show.SignUpSec);
  const dispatch = useAppDispatch();

  const [userNameTaken, setUserUserNameTaken] = useState<boolean>(false);

  const handleUserNameTaken = (event: React.ChangeEvent<HTMLInputElement>) => {
    // we need to call the api to see if the userName is available or not ...
    const currentUserName = event.currentTarget.value;
    isUserNameTaken(currentUserName)
      ? setUserUserNameTaken(true)
      : setUserUserNameTaken(false);
  };

  const [validEmail, setValidEmail] = useState<boolean>(true);
  const [validPassword, setValidPassword] = useState<passwordStatus>({
    password: "",
    isLenght: true,
    isConfirm: true,
  });

  const handleSignUp = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const signUpForm = event.target;
    const signUpFormData = new FormData(signUpForm);
    const userName: string = signUpFormData.get("name-input")?.toString() || "";
    const userEmail: string =
      signUpFormData.get("email-input")?.toString() || "";
    const userPassword: string =
      signUpFormData.get("password-input")?.toString() || "";
    const userConfirmation: string =
      signUpFormData.get("confirm-input")?.toString() || "";

    const isEmailValid = EmailValidator.validate(userEmail);
    console.log(`user email is : ${userEmail}`);
    console.log(EmailValidator.validate(userEmail));
    isEmailValid ? setValidEmail(true) : setValidEmail(false);

    setValidPassword(passwordValidation(userPassword, userConfirmation, 8));

    if (
      !userNameTaken &&
      isEmailValid &&
      passwordValidation(userPassword, userConfirmation, 8).isLenght &&
      passwordValidation(userPassword, userConfirmation, 8).isConfirm
    ) {
      toast.add({
        title: "Signup completed",
        type: "loading",
        description: "you will be redirected to your dashboard shorty ;)",
        id: "signup-toast",
      });
    }
  };

  return (
    <form
      onSubmit={handleSignUp}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
        }
      }}
      className={`flex flex-col gap-5 mt-5 max-sm:mt-0`}
    >
      <div className="w-full flex justify-end">
        <button
          className="border rounded-full p-1.5 bg-main-hover duration-200 ease-in-out transition-all hover:bg-main-bg-1 cursor-pointer"
          onClick={() => {
            dispatch(hideAll());
          }}
        >
          <MdClose size={20} />
        </button>
      </div>
      <h1 className="font-geist font-bold text-lg">Create an account</h1>
      <p className="font-geist text-sm text-main-secondary">
        Enter your information below to create your account
      </p>
      <div className="font-geist flex flex-col gap-1">
        <label htmlFor="name-input" className="text-sm font-bold">
          Name{" "}
          <span className="text-xs text-main-secondary">
            (this will be used for your link)
          </span>
        </label>
        <input
          required
          onChange={handleUserNameTaken}
          maxLength={20}
          type="text"
          name="name-input"
          id="name-input"
          placeholder="John Doe"
          className={`border rounded-lg mt-1 py-2 px-2 bg-main-bg-2 duration-500 ease-in-out transition-all focus:outline-1 focus:outline-main-secondary border-none`}
        />
        {userNameTaken && (
          <span className="text-red-500 font-bold text-sm">
            Name taken, try something else !
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <div className="font-geist flex flex-col ">
          <label htmlFor="email-input" className="text-sm font-bold">
            Email
          </label>
          <input
            required
            type="email"
            onChange={() => {
              // clear error
              if (!validEmail) {
                setValidEmail(true);
              }
            }}
            id="email-input"
            name="email-input"
            placeholder="m@example.com"
            className="border rounded-lg mt-1 py-2 px-2 bg-main-bg-2 duration-500 ease-in-out transition-all focus:outline-1 focus:outline-main-secondary border-none "
          />
        </div>
        {!validEmail && (
          <span className="text-red-500 font-bold text-sm">
            Email is not valid
          </span>
        )}
        <p className="text-sm text-main-secondary">
          We'll use this to contact you. We will not share your email with
          anyone else.
        </p>
      </div>
      <div>
        <div className="font-geist flex flex-col gap-1">
          <label htmlFor="pass-input" className="text-sm font-bold">
            Password
          </label>
          <input
            required
            name="password-input"
            onChange={() => {
              // clear error
              setValidPassword({
                password: "",
                isLenght: true,
                isConfirm: true,
              });
            }}
            type="password"
            id="password-input"
            className="border rounded-lg mt-1 py-2 px-2 bg-main-bg-2 duration-200 ease-in-out transition-all focus:outline-1 focus:outline-main-secondary border-none "
          />
        </div>
        {validPassword?.isLenght ? (
          validPassword.isConfirm ? null : (
            <span className="text-red-500 font-bold text-sm">
              passwords don't match
            </span>
          )
        ) : (
          <span className="text-red-500 font-bold text-sm">
            password too short
          </span>
        )}
        <p className="text-sm text-main-secondary">
          Must be at least 8 characters long.
        </p>
      </div>
      <div className="font-geist flex flex-col gap-1">
        <div className="font-geist flex flex-col">
          <label htmlFor="confirm-input" className="text-sm font-bold">
            Confirm Password
          </label>
          <input
            required
            name="confirm-input"
            type="password"
            id="confirm-input"
            className="border rounded-lg mt-1 py-2 px-2 bg-main-bg-2 duration-200 ease-in-out transition-all focus:outline-1 focus:outline-main-secondary border-none "
          />
        </div>
        <p className="text-sm text-main-secondary">
          Please confirm your password.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <button
          className="h-10 bg-white px-2 py-1 rounded-lg duration-200 ease-out cursor-pointer  hover:inset-shadow-md hover:bg-gray-200 active:scale-[.98] mb-1"
          type="submit"
        >
          <span className="text-sm text-black font-geist">Create Acount</span>
        </button>
        <button
          disabled
          className="disabled:bg-main-bg-1 h-10 bg-main-bg-2 border-none outline outline-gray-800 px-2 py-1 rounded-lg duration-200 ease-out cursor-pointer  hover:inset-shadow-md hover:bg-main-bg-1 hover:outline-gray-700 active:scale-[.98]"
        >
          <span className="text-sm text-white font-geist">
            SignUp with Google
          </span>
        </button>
        <p className="font-geist text-center text-sm text-main-secondary">
          Already have an account?{" "}
          <span
            className="underline text-main-secondary duration-200 ease-in-out transition-all hover:text-white cursor-pointer"
            onClick={() => {
              dispatch(showLogin());
            }}
          >
            Sign In
          </span>
        </p>
      </div>
    </form>
  );
}
