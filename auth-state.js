// Auth State Handler
(function () {
    const loginNavLink = document.getElementById('loginLink');
    if (!loginNavLink || typeof auth === 'undefined' || !auth) return;

    function attachLogoutHandler(el) {
        el.href = "#";
        el.onclick = function (e) {
            e.preventDefault();
            if (confirm("Do you want to logout?")) {
                auth.signOut().then(() => {
                    window.location.href = "index.html";
                });
            }
        };
    }

    auth.onAuthStateChanged(user => {
        if (user) {
            const displayName = user.displayName;

            if (displayName) {
                const firstName = displayName.trim().split(' ')[0];
                loginNavLink.textContent = `Hi, ${firstName}`;
                attachLogoutHandler(loginNavLink);
            } else if (typeof db !== 'undefined' && db) {
                db.collection('users').doc(user.uid).get().then((doc) => {
                    if (doc.exists && doc.data().fullname) {
                        const firstName = doc.data().fullname.trim().split(' ')[0];
                        loginNavLink.textContent = `Hi, ${firstName}`;
                    } else {
                        const emailName = user.email ? user.email.split('@')[0] : 'User';
                        loginNavLink.textContent = `Hi, ${emailName}`;
                    }
                    attachLogoutHandler(loginNavLink);
                }).catch((error) => {
                    console.log("Firestore Error:", error);
                    const emailName = user.email ? user.email.split('@')[0] : 'User';
                    loginNavLink.textContent = `Hi, ${emailName}`;
                    attachLogoutHandler(loginNavLink);
                });
            } else {
                const emailName = user.email ? user.email.split('@')[0] : 'User';
                loginNavLink.textContent = `Hi, ${emailName}`;
                attachLogoutHandler(loginNavLink);
            }
        } else {
            loginNavLink.textContent = "Login";
            loginNavLink.href = "login.html";
            loginNavLink.onclick = null;
        }
    });
})();
