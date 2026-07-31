What is Prompt Engineering :-

- Prompt Engineering is the pratice of designing and refining the instruction (called prompts) given to an AI model to get better, more accurate & more useful output.

What is LLM :-

- LLM stands for large language model.
it is an AI model trained on massive amount of text data to ->

1. understand language
2. predict the next word in a sentence
3. Generate meaningful response

ex. google keyboard

Role of LLM in Prompt Engineering :-

- prompt engineering -> How to talk 
- LLM -> who you're talking to

- LLM's helps us to ->

1. read our prompt
2. interpret our intent
3. generate a good responce based on our prompt.

Module 1 -> Introduction to LLM & prompting basics

Descriminative AI ->

- Descriminative AI is a AI technique that helps us to classify the data.
- ex.

1. Email - spam & not not spam
2. Face ID (face recognition)
3. Netflix recomendation etc..

Genrative AI ->

- In generative AI, it is not only classify the data but it generate some new data through AI.
- ex.

1. ChatGPT (Text generation/image)
2. Midjourney (image generation)
3. Github Copilot (code generation) etc...

Evolution of -> RNN, LSTM & transformer

1. RNN (Recurrent Neural Network)

- An RNN is a type of neural network designed to process sequencial data like...
  - text 
  - speech
  - time series etc...
- it process the data step by step.
- it remember privious information using hidden state in RNN.

Previous inf. -> RNN -> new inf.

Ex. sentence - "i love AI"
RNN reads it - "i" -> then "love' -> then "AI"
(like keeping memory of previous word)

The dis-advantages are ->

1. it can't remember a long sentence because of short memory.
2. struggle with reading long sentence.

2. LSTM :-

- it stands for long short-term memory.
- it is an improved version of RNN.

How LSTM works ->

- LSTM uses some gates to control info.
    - forget gate -> removes the useless data
    - input gate -> adds new data/ info.
    - output gate -> decides whats the output

- basically it acts like a "smart memory system".

Advantages ->

- it solve RNN's memory problem.
- works well for
    - language translation
    - speech recognition
    - Time-series predition

3. Transformer ->

- transformer is Modern AI architecture that power LLM's (like ChatGPT).

How it works ->

- uses self-attention mechanism.
    (it allows to understand context, relation between words in a sequence)
- looks at all words at once, not step by step. 

ex. "the animal didn't cross the road because it was tired"

- in this ex, the transformer understand "it" refers to animal using attention mechanism.

Advantages ->
1. handle long context very well.
2. Faster (processing is very first)
3. give more accurate o/p than RNN/LSTM.

feature               RNN            LSTM          Transformer
dataprocessing     sequential      sequential       parallel
memory               short            long          very long
speed                 slow            slow            fast
performance          basic            better          best

Prompt Engineering ->

- by the help of transformer we can do the prompt engineering in a better way.

1. long context : transformer helps to memories the long context given in prompt.(it work on parallel data processing)

2. contextual understanding : 

ex. Bank (river bank, financial bank)

- AI don't read our words, it read tokens
- we can't take 1 token as a 1 word, although "unbeliveable" word can segrigate to different token.

ex.

- words : "playing" -> play + ing
- words : transformation -> trans + form + ation

- AI didn't understand words directly so we can segrigate different token to form prefix(re- , un-) & suffix (-ing ,-ation ,-ed) so that AI can recreate some words by recognize it properly.

Token ->

AI Tools                  approx token limit

ChatGPT                    ~128,000 to ~256,000 token
                            (depending on version)

Gemini                     ~1,000,000 to ~2,000,000 tokens

Claude                     ~2,000,000 tokens (standard)
                           upto ~1,000,000 token (enterprize)
                           
perplexity                 ~128,000 to ~2,000,000 tokens