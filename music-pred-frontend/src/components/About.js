import React from 'react'
import classes from "./About.module.css";

function About() {
  return (
    <section className={classes.section}>
        <h1 className={classes.aboutheader}>About</h1>
        <p className={classes.text}>
            This app uses PyTorch (for model building, training and evaluation), Python (for a Flask server & data manipulation), and React.js (frontend) to create a tool for music producers to learn certain characteristics about trap samples or songs they like, and give them a conceptual starting point to create a similar sound.
        </p>
        <p className={classes.text}>
            Simply press record, play whatever song or sample you want to analyze over a 10 second period, and watch as the Neural Networks & Transformers work their magic!
        </p>
        <h2 className={classes.subheader}>How Does it Work</h2>
        <p className={classes.text}>
            To start, a script records audio for 10 seconds within the React frontend. This audio gets passed to a Flask server and saved as a .wav file. Then, a Python script is triggered that performs several tasks:
        </p>
        <p className={`${classes.text} ${classes.leftalign}`}>
            1. Deep Convolutional Neural Networks take the audio file and predict the sample’s key, mode, and feel.
        </p>
        <p className={`${classes.text} ${classes.leftalign}`}>
            2. Using the librosa audio processing library, the sample's BPM is predicted.
        </p>
        <p className={`${classes.text} ${classes.leftalign}`}>
            3. All these labels are sent to ChatGPT via the OpenAI API, which returns guidance on how to create a similar sound.
        </p>
        <p className={classes.text}>
            These predictions and suggestions are then passed back to the React app, where the user can immediately get to work.
        </p>
        <h2 className={classes.subheader}>The Development Process</h2>
        <p className={classes.text}>
            Before building the models, a dataset was assembled by labeling ~200 songs for their key, mode, and feel, and then slicing them into samples. CNNs were trained for each prediction task. After refining the model architectures and collecting more data, the results were hooked up to the OpenAI API. 
        </p>
        <p className={classes.text}>
            The frontend and Flask server were developed and integrated to complete the full-stack pipeline. The initial rendition of <strong>Producers-Forte</strong> was then finalized, and fine-tuning continues.
        </p>
        <p className={classes.text}>
            Producers-Forte is a customized extension of a prior open-source idea, adapted and rebuilt to suit new personal learning goals and creative direction.
        </p>
    </section>
  );
}

export default About;
