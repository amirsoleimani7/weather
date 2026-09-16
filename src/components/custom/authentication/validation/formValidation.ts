export type passwordStatus = {
  password: string;
  isLenght: boolean;
  isConfirm: boolean;
};

export function passwordValidation(
  userPassword: string,
  passwordConfirmation: string,
  minLenght: number,
): passwordStatus {

  
  const passwordResault: passwordStatus = {
    password: userPassword,
    isLenght: userPassword.length >= minLenght ? true : false,
    isConfirm: userPassword === passwordConfirmation,
  };

  console.log(passwordResault);

  return passwordResault;
}
