from openai import OpenAI

# OPENAI_API_KEYを環境変数に設定してください。
client = OpenAI()

question = input("AIになんでも聞いてみてね！：")

#ここがAPIです----------------------------
response = client.chat.completions.create(
    model="gpt-6-luna",
    messages=[{"role": "user", "content": question}]
)
#---------------------------------------

print("AIの答え：", response.choices[0].message.content)

