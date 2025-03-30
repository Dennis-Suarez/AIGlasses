from transformers import pipeline
question_answerer = pipeline("question-answering", model='distilbert-base-cased-distilled-squad')

context = r"""
Calories=140 kcal

Total Fat=1.5 g

Saturated Fat=0 g

Sugars=12 g

Sodium=0.22 g

Fiber=2 g

Protein=3 g
"""

result = question_answerer(question="how much calories is there?",     context=context)
print(
f"Answer: '{result['answer']}', score: {round(result['score'], 4)}, start: {result['start']}, end: {result['end']}"
)