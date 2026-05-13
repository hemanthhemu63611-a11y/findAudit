from flask import Flask, request, jsonify
import os
import requests
try:
    from dotenv import load_dotenv
    load_dotenv()
except Exception:
    # dotenv not installed or .env not present; continue using environment variables
    pass

app = Flask(__name__)

GROQ_API_KEY = os.getenv('GROQ_API_KEY')
GROQ_ENDPOINT = os.getenv('GROQ_ENDPOINT', 'https://api.groq.com/openai/v1')
GROQ_MODEL = os.getenv('GROQ_MODEL', 'openai/gpt-oss-20b')


def call_groq(prompt):
    if not GROQ_API_KEY:
        return None
    headers = {
        'Authorization': f'Bearer {GROQ_API_KEY}',
        'Content-Type': 'application/json'
    }
    payload = {
        'model': GROQ_MODEL,
        'messages': [
            {'role': 'user', 'content': prompt}
        ],
        'max_tokens': 300,
        'temperature': 0.7
    }
    try:
        r = requests.post(GROQ_ENDPOINT + '/chat/completions', json=payload, headers=headers, timeout=15)
        if r.status_code != 200:
            print(f"GROQ Error {r.status_code}: {r.text}")
            r.raise_for_status()
        data = r.json()
        # Extract text from OpenAI-compatible response
        if 'choices' in data and len(data['choices']) > 0:
            message = data['choices'][0].get('message', {})
            return message.get('content', '').strip()
        return None
    except requests.exceptions.RequestException as e:
        print(f"GROQ Request Error: {e}")
        return None
    except ValueError as e:
        print(f"GROQ JSON Error: {e}")
        return None


@app.after_request
def add_cors_headers(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type,Authorization'
    response.headers['Access-Control-Allow-Methods'] = 'GET,POST,PUT,DELETE,OPTIONS'
    return response


@app.route('/generate-description', methods=['POST'])
def generate_description():
    body = request.json or {}
    title = body.get('title', '').strip()
    prompt = f"Write a professional audit finding description for the title: {title}\n\n"
    text = call_groq(prompt)
    if not text:
        text = f"The finding titled '{title or 'Untitled'}' requires attention. Provide steps to investigate and remediate."
    return jsonify({'description': text})


@app.route('/recommendations', methods=['POST'])
def recommendations():
    body = request.json or {}
    description = body.get('description', '').strip()
    if not description:
        return jsonify({'recommendations': ["Please enter a description or generate one first."]})
    prompt = f"Given this audit finding description, list 3 concise remediation recommendations:\n\n{description}\n\nRecommendations:"
    text = call_groq(prompt)
    if not text:
        recs = ["Investigate logs", "Apply relevant configuration changes", "Perform vulnerability scan"]
    else:
        recs = [line.strip().lstrip('-•').strip() for line in text.split('\n') if line.strip()]
        recs = [r for r in recs if r]
        if not recs:
            recs = [text.strip()]
    return jsonify({'recommendations': recs[:5]})


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
