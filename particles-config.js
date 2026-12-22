tsParticles.load("tsparticles", {
  particles: {
    number: {
      value: 120
    },

    color: {
      value: "#c29b72"
    },

    size: {
      value: {
        min: 1,
        max: 3
      }
    },

    move: {
      enable: true,
      speed: 1
    }
  },

  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "repulse"
      }
    },

    modes: {
      repulse: {
        distance: 100
      }
    }
  }
});