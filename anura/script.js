(() => {
    const code = document.querySelector("code");

    code.textContent = `
        ${
            window.location.protocol !== "file:"
                ? window.location.origin + "/anura/"
                : "https://civil-repo.quartinal.me/anura/"
        }
    `;
})();
