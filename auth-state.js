// Auth State Handler
const loginNavLink = document.getElementById('loginLink');

if (loginNavLink) {
    auth.onAuthStateChanged(user => {
        if (user) {
            // User is signed in.
            console.log("User is logged in:", user.uid);

            // Try to get name from Firebase Auth profile first (always available)
            let displayName = user.displayName;

            if (displayName) {
                // We have a name from Firebase Auth
                const firstName = displayName.split(' ')[0];
                loginNavLink.innerHTML = `Hi, ${firstName}`;
                loginNavLink.href = "#";

                // Add logout functionality
                loginNavLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    if (confirm("Do you want to logout?")) {
                        auth.signOut().then(() => {
                            window.location.href = "index.html";
                        });
                    }
                });
            } else {
                // Fallback: Try Firestore if displayName is not set
                db.collection('users').doc(user.uid).get().then((doc) => {
                    if (doc.exists) {
                        const userData = doc.data();
                        const firstName = userData.fullname.split(' ')[0];
                        loginNavLink.innerHTML = `Hi, ${firstName}`;
                    } else {
                        // Last resort: use email username
                        const emailName = user.email.split('@')[0];
                        loginNavLink.innerHTML = `Hi, ${emailName}`;
                    }

                    loginNavLink.href = "#";
                    loginNavLink.addEventListener('click', (e) => {
                        e.preventDefault();
                        if (confirm("Do you want to logout?")) {
                            auth.signOut().then(() => {
                                window.location.href = "index.html";
                            });
                        }
                    });
                }).catch((error) => {
                    console.log("Firestore Error:", error);
                    // Use email as last resort
                    const emailName = user.email.split('@')[0];
                    loginNavLink.innerHTML = `Hi, ${emailName}`;
                    loginNavLink.href = "#";
                });
            }

        } else {
            // User is signed out.
            console.log("User is logged out");
            loginNavLink.innerHTML = "Login";
            loginNavLink.href = "login.html";
        }
    });
}
