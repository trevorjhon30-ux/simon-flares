(() => {
  const content = window.PAGE_CONTENT;
  document.getElementById("message").textContent = content.message;
  document.getElementById("verse-text").textContent = content.verse;
  document.getElementById("verse-reference").textContent = content.verseReference;
  const list = document.getElementById("accounts");

  content.accounts.forEach((account, index) => {
    const card = document.createElement("article");
    card.className = "account";
    const number = String(account.number);
    const info = document.createElement("div");
    info.className = "account-info";
    const top = document.createElement("div");
    top.className = "account-top";
    const icon = document.createElement("span");
    icon.className = "bank-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = String(index + 1).padStart(2, "0");
    const names = document.createElement("div");
    const bank = document.createElement("h3");
    bank.textContent = account.bank;
    const holder = document.createElement("p");
    holder.className = "holder";
    holder.textContent = account.holder;
    names.append(bank, holder);
    top.append(icon, names);
    const label = document.createElement("p");
    label.className = "number-label";
    label.textContent = "ACCOUNT NUMBER";
    const value = document.createElement("p");
    value.className = "number";
    value.textContent = number;
    info.append(top, label, value);
    const button = document.createElement("button");
    button.className = "copy";
    button.type = "button";
    button.setAttribute("aria-label", `Copy ${account.bank} account number`);
    button.innerHTML = '<span aria-hidden="true">⧉</span> <span class="copy-label">Copy</span>';
    const status = document.createElement("span");
    status.className = "sr-only";
    status.setAttribute("role", "status");
    button.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(number);
        } else {
          const field = document.createElement("textarea");
          field.value = number;
          field.style.position = "fixed";
          field.style.opacity = "0";
          document.body.appendChild(field);
          field.select();
          const copied = document.execCommand("copy");
          field.remove();
          if (!copied) throw new Error("Copy unavailable");
        }
        button.querySelector(".copy-label").textContent = "Copied!";
        status.textContent = `${account.bank} account number copied.`;
        setTimeout(() => { button.querySelector(".copy-label").textContent = "Copy"; }, 2500);
      } catch {
        status.textContent = "Copy failed. Please select the account number and copy it manually.";
        button.querySelector(".copy-label").textContent = "Select number";
      }
    });
    card.append(info, button, status);
    list.appendChild(card);
  });
})();
