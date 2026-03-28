(() => {
    const code = document.querySelector("code");

    code.textContent = `
        ${
            window.location.protocol !== "file:"
                ? window.location.origin
                : "https://civil-repo.quartinal.me/anura/"
        }
    `;
})();