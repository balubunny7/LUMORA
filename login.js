
const loginForm = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");
const loginMessage = document.getElementById("loginMessage");

console.log("Login form:", loginForm);

if (!loginForm) {
    console.error("Login form not found!");
} else {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        loginButton.disabled = true;
        loginButton.textContent = "Signing in...";
        loginMessage.textContent = "";

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            const { data, error } =
                await supabaseClient.auth.signInWithPassword({
                    email,
                    password
                });

            if (error) throw error;

            const role = data.user.app_metadata?.role;

            if (role !== "admin") {
                await supabaseClient.auth.signOut();
                throw new Error("This account does not have administrator access.");
            }

            window.location.href = "admin.html";

        } catch (error) {
            console.error("Login error:", error);

            loginMessage.textContent = error.message;
            loginMessage.style.color = "#D45B5B";

            loginButton.disabled = false;
            loginButton.textContent = "Sign In →";
        }
    });
}
