let question1 = () => {
  // 1. Print numbers from 1 to 10. Loop from 1 to 10 and print each number.
  console.info(`Printing numbers 1 to 10`);
  for (let i = 1; i < 11; i++) {
    console.log(i);
  }
};

let question2 = () => {
  // 2. Print only even numbers from 1 to 20. Use a loop and condition to print only even ones.
  console.info(`Printing even numbers from 1 to 20`);
  for (let i = 1; i < 21; i++) {
    if (i % 2 === 0) console.log(`${i} is even`);
  }
};

let question3 = () => {
  // 3. Print numbers from 10 to 1. Reverse loop with a decrement.
  console.info(`Printing numbers 10 to 1`);
  for (let i = 10; i > 0; i--) {
    console.log(i);
  }
};

let question4 = () => {
  // 4. Print the word "Yes" times. Repeat using a loop.
  console.info(`Printing the yes using loop`);
  for (let i = 1; i < 11; i++) {
    console.log("yes");
  }
};

let question5 = () => {
  // 5. Print whether numbers from 1 to 10 are even or odd. For each number, check: even -> "Even", else -> "Odd".
  console.info(`Printing numbers from 1 to 10 if they are even or odd`);
  for (let i = 1; i < 11; i++) {
    if (i % 2 === 0) console.log(`${i} is Even`);
    else console.log(`${i} is Odd`);
  }
};

let question6 = () => {
  // Ask user for a number and say if it's positive or negative. Use prompt() and a conditional.
  console.info(`Number Verification`);
  let userInput = prompt(
    `Enter a number to check if it's positive or negative`
  );
  if (userInput === null) {
    console.warn(`Operation Cancelled!!!`);
    return;
  }
  userInput = userInput.trim();
  if (userInput === "") {
    console.error(`Empty Input! Please enter a valid number.`);
    return;
  }
  let value = Number(userInput);

  if (isNaN(value)) {
    console.error(`Invalid Input! Only numbers are allowed.`);
    return;
  }

  if (value > 0) console.log(`${value} is Positive`);
  else if (value < 0) console.log(`${value} is Negative`);
  else console.log(`${value} is Neutral`);
};

let question7 = () => {
  // 7. Ask user’s age and check if eligible to vote. If age >= 18 → "Eligible", else → "Not eligible"
  console.info(`Vote eligibility validation`);
  let userInput = prompt(`Enter your age for vote eligibility validation`);
  if (userInput === null) {
    console.warn(`Operation Cancelled!!!`);
    return;
  }
  userInput = userInput.trim();
  if (userInput === "") {
    console.error(`Empty Input! Please enter a valid number.`);
    return;
  }
  let value = Number(userInput);

  if (isNaN(value)) {
    console.error(`Invalid Input! Only numbers are allowed.`);
    return;
  }

  if (value > 17) console.log(`You are eligible to vote`);
  else console.log(`You are not eligible to vote`);
};

let question8 = () => {
  // 8. Print multiplication table of 5. Use loop to print 5 × 1 to 5 × 10.
  console.info(`Printing Table of 5`);
  let num = 5;
  for (let i = 1; i < 11; i++) {
    console.log(`${num} x ${i} = ${i * num}`);
  }
};

let question9 = () => {
  // 9. Count how many numbers between 1 and 15 are greater than 8. Loop and count conditionally.
  console.info(`Counting numbers between 1 to 15 greater than 8`);
  let count = 0;
  for (let i = 1; i < 16; i++) {
    if (i > 8) count++;
  }
  console.log(`count: ${count}`);
};

let question10 = () => {
  // 10. Ask user for password and print access status. Hardcoded correct password. Compare with user input.
  console.info(`Password validation`);
  const password = "harsh123";
  let userInput = prompt("Enter your password");
  if (userInput === null) {
    console.warn(`Password Validation Cancelled!!!`);
    return;
  }
  userInput = userInput.trim();
  if (userInput === "") {
    console.error(
      `Empty Input!!! Please input valid characters and numbers...`
    );
    return;
  }
  if (userInput.toLowerCase() === password.toLowerCase())
    console.log(`Welcome`);
  else console.error(`Password Incorrect!!! Try again...`);
};

let question11 = () => {
  // 11. Allow only 3 attempts to enter correct password. If user gets it right early, stop. If not → "Account locked"
  console.info(`Password validation`);
  const password = "harsh123";
  let count = 0;
  while (count < 3) {
    let userInput = prompt(`Enter your password (Attempts left: ${3 - count})`);
    count++;

    if (userInput === null) {
      console.warn(`Password Validation Cancelled!`);
    } else {
      userInput = userInput.trim();
      if (userInput === "") {
        console.error(`Empty Input! Please enter valid characters...`);
      } else if (userInput.toLowerCase() === password.toLowerCase()) {
        console.log(`Welcome`);
        return;
      } else {
        console.error(`Password Incorrect! Try again...`);
      }
    }

    if (count === 3) {
      console.error(`Account Locked!!!`);
    }
  }
};

let question12 = () => {
  // 12. Ask user for words until they type "stop". Count how many times they typed "yes". Loop until "stop" is typed. Count "yes".
  console.info(`"Yes" or "Stop" fun game`);
  let count = 0;
  while (true) {
    let userInput = prompt(`"Yes" or "Stop"`);
    if (userInput === null) {
      console.warn(`Pressed Cancel! Type "yes" or "no"...`);
      continue;
    } else {
      userInput = userInput.trim().toLowerCase();
      if (userInput === "") {
        console.error(`Empty input! Type "yes" or "no"...`);
        continue;
      } else if (userInput === "Yes".toLowerCase()) {
        console.log(`Yes, Again...`);
        count++;
        continue;
      } else if (userInput === "Stop".toLowerCase()) {
        console.log(`Stopping. Yes typed ${count} times.`);
        return;
      } else console.error(`Invalid Input! Type "yes" or "no"...`);
    }
  }
};

let question13 = () => {
  // 13. Print numbers divisible by 7 from 1 to 50. Use modulo % and loop.
  console.info(`Printing numbers between 1 to 50 divisible by 7`);
  for (let i = 1; i < 51; i++) {
    if (i % 7 === 0) console.log(i);
  }
};

let question14 = () => {
  // 14. Sum of all odd numbers from 1 to 30. Add only odd numbers. Print final sum.
  console.info(`Adding all odd numbers from 1 to 30`);
  let sum = 0;
  for (let i = 1; i < 31; i++) if (i % 2 === 1) sum += i;
  console.log(`Sum will be ${sum}`);
};

let question15 = () => {
  // 15. Keep asking number until user enters an even number. Use while loop. Stop only if input is even.
  console.info(`Number asking game`);
  while (true) {
    let userInput = prompt(`Enter certain numbers to stop game`);
    if (userInput === null) {
      console.warn(`Pressed Cancelled! But game will not stop...`);
    } else {
      userInput = userInput.trim();
      if (userInput === "") {
        console.error(
          `Empty Input! Please enter certain number to end game...`
        );
        continue;
      } else {
        let num = Number(userInput);
        if (isNaN(num)) {
          console.error(
            `Invalid Input, Please enter certain number to end game...`
          );
          continue;
        } else if (num % 2 === 0) {
          console.log(
            `Received an Even Number... Stopping Game... Have a Nice Day...`
          );
          break;
        } else {
          console.log(`Received an Odd Number... Game will continue...`);
        }
      }
    }
  }
};

let question16 = () => {
  // 16. Print numbers between two user inputs. Input start and end using prompt() → print all between.
  console.info(`Number Printing Area`);
  let num1 = Number(prompt(`Enter first number`));
  let num2 = Number(prompt(`Enter Second number`));
  let step = num1 < num2 ? +1 : -1;
  for (let i = num1; i !== num2 + step; i += step) {
    console.log(i);
  }
};

let question17 = () => {
  // 17. Print only first 3 odd numbers from 1 to 20. Use loop. Stop with break after 3 odd prints.
  console.info(`First three Odd number printer`);
  let count = 0;
  for (let i = 1; i < 21; i++) {
    if (i % 2 === 1) {
      console.log(i);
      count++;
      if (count === 3) break;
    }
  }
};

let question18 = () => {
  // 18. Ask user 5 numbers. Count how many are positive. Use loop + condition + counter.
  console.info(`Positive Number Counter`);
  let count = 0;
  for (let i = 0; i < 5; i++) {
    let num = Number(prompt(`Enter a number`));
    if (num > 0) {
      console.log(`${num} is positive...`);
      count++;
    } else if (num < 0) {
      console.log(`${num} is negative...`);
    } else {
      console.log(`${num} is neutral number Zero...`);
    }
  }
  console.log(`We got ${count} positive numbers...`);
};

let question19 = () => {
  // 19. ATM Simulator – Allow 3 withdrawals. Start with ₹1000 balance. Ask withdrawal amount 3 times. If enough balance → deduct. Else → print "Insufficient balance"
  console.info(`ATM Simulator`);
  let amount = 1000;
  let count = 0;
  while (true) {
    if (count === 3) {
      console.info(`Withdrawal Limit Reached...`);
      break;
    }
    let decision = prompt(
      `Do you want to withdraw from your Account ( Yes / No )
[ Remaining amount = ₹${amount} ]`
    );
    if (decision === null) {
      console.log(`Exiting ATM Simulator`);
      break;
    }
    if (decision.trim() === "") {
      console.error(`Invalid Input! Please enter from ( Yes / No )`);
      continue;
    } else {
      if (decision.toLowerCase() === "YES".toLowerCase()) {
        let withdraw = prompt(
          `How much amount you want to withdraw ( in digits );
[ ${3 - count} chance left ] [ Remaining amount = ₹${amount} ]`
        );
        if (withdraw === null) {
          console.error(`Pressed Cancelled! Exiting ATM Simulator...`);
          continue;
        } else {
          withdraw = withdraw.trim();
          if (withdraw === "") {
            console.error(`Empty Input! Aborting Withdrawal Process...`);
            count++;
            continue;
          } else {
            let filteredAmount = Number(withdraw);
            if (isNaN(filteredAmount)) {
              console.error(`Invalid Input! Aborting Withdrawal Process...`);
              count++;
              continue;
            } else {
              if (amount < filteredAmount) {
                console.error(
                  `Can't withdraw ₹${filteredAmount} from remaining amount ₹${amount}`
                );
                count++;
                continue;
              } else {
                amount -= filteredAmount;
                console.log(
                  `₹${filteredAmount} withdrawn from account... [ Remaining amount = ₹${amount} ]`
                );
                count++;
                continue;
              }
            }
          }
        }
      } else if (decision.toLowerCase() === "NO".toLowerCase()) {
        console.log(`Exiting ATM Simulator...`);
        break;
      } else {
        console.log(`Invalid Input! Please enter from ( Yes / No )`);
      }
    }
  }
  console.info(`[ Remaining amount = ₹${amount} ]`);
};
