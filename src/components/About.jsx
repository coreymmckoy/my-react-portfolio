import profileImage from "../assets/profilepic.jpg";


function About() {
    return (
    <div id="about">
            <header>
                <h1>About Me</h1>

                <img
                    src={profileImage}
                    alt="Profile picture of me in an office setting"
                    width="250"
                />
            </header>
  </div>
    );
}

export default About;