import { NavLink } from "react-router-dom";
import {
    Show,
    SignInButton,
    SignUpButton,
    UserButton,
} from "@clerk/react";

export function Nav() {
    return (
        <nav aria-label="Main navigation">
            <ul>
                <li>
                    <NavLink to="/employees">
                        Employees
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/organization">
                        Organization
                    </NavLink>
                </li>

                <Show when="signed-out">
                    <li>
                        <SignInButton mode="modal">
                            <button>Log In</button>
                        </SignInButton>
                    </li>

                    <li>
                        <SignUpButton mode="modal">
                            <button>Register</button>
                        </SignUpButton>
                    </li>
                </Show>

                <Show when="signed-in">
                    <li>
                        <UserButton />
                    </li>
                </Show>
            </ul>
        </nav>
    );
}