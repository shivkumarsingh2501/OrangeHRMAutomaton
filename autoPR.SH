git add .
git commit -m "automation update"
git push origin feature/login-test

gh pr create \
--title "Automation Update" \
--body "Generated Playwright automation"