with open("c:/antigravity/rngmeter/app.js", "r", encoding="utf-8") as f:
    content = f.read()

content = content.replace("\\`", "`").replace("\\${", "${")

with open("c:/antigravity/rngmeter/app.js", "w", encoding="utf-8") as f:
    f.write(content)

print("Fixed syntax")
