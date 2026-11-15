// Calibrated PGA 2K25 wind lookup tables extracted from caddiewizard.golf
export interface WindAnglePoint {
  angle: number;
  lateral: number;
  distance: number;
}

export type WindBandKey = "low" | "medium" | "high" | "veryHigh";
export type WindModeKey = "lowmed" | "high" | "veryhigh";
export type ClubGroupKey = "driver" | "irons" | "shortIron" | "sw" | "swLow";

export const WIND_DISTANCE_TABLES: Record<
  WindBandKey,
  Record<string, Record<number, WindAnglePoint>>
> = {
  "low": {
    "driver": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 1,
        "distance": 0.79
      },
      "89": {
        "angle": 89,
        "lateral": 1,
        "distance": 0
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "225": {
        "angle": 225,
        "lateral": 1,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 1,
        "distance": 0.79
      }
    },
    "3w": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 1,
        "distance": 0.79
      },
      "89": {
        "angle": 89,
        "lateral": 1,
        "distance": 0
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 1,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 1,
        "distance": 0.79
      }
    },
    "5w": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 1,
        "distance": 0.79
      },
      "89": {
        "angle": 89,
        "lateral": 1,
        "distance": 0
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 1,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 1,
        "distance": 0.79
      }
    },
    "2h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 1,
        "distance": 0.79
      },
      "89": {
        "angle": 89,
        "lateral": 1,
        "distance": 0
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 1,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 1,
        "distance": 0.79
      }
    },
    "3h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 1,
        "distance": 0.79
      },
      "89": {
        "angle": 89,
        "lateral": 1,
        "distance": 0
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 1,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 1,
        "distance": 0.79
      }
    },
    "4h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 1,
        "distance": 0.79
      },
      "89": {
        "angle": 89,
        "lateral": 1,
        "distance": 0
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 1,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 1,
        "distance": 0.79
      }
    },
    "5h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 1,
        "distance": 0.79
      },
      "89": {
        "angle": 89,
        "lateral": 1,
        "distance": 0
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 1,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 1,
        "distance": 0.79
      }
    },
    "2i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1.07,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "207": {
        "angle": 207,
        "lateral": 0.5,
        "distance": 2
      },
      "224": {
        "angle": 224,
        "lateral": 0.33,
        "distance": 0.7
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.7,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.56,
        "distance": 0.79
      },
      "318": {
        "angle": 318,
        "lateral": 0.5,
        "distance": 0.5
      },
      "333": {
        "angle": 333,
        "lateral": 0.25,
        "distance": 0.5
      }
    },
    "3i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1.07,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "207": {
        "angle": 207,
        "lateral": 0.5,
        "distance": 2
      },
      "224": {
        "angle": 224,
        "lateral": 0.33,
        "distance": 0.7
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.7,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.56,
        "distance": 0.79
      },
      "318": {
        "angle": 318,
        "lateral": 0.5,
        "distance": 0.5
      },
      "333": {
        "angle": 333,
        "lateral": 0.25,
        "distance": 0.5
      }
    },
    "4i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1.07,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "207": {
        "angle": 207,
        "lateral": 0.5,
        "distance": 2
      },
      "224": {
        "angle": 224,
        "lateral": 0.33,
        "distance": 0.7
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.7,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.56,
        "distance": 0.79
      },
      "318": {
        "angle": 318,
        "lateral": 0.5,
        "distance": 0.5
      },
      "333": {
        "angle": 333,
        "lateral": 0.25,
        "distance": 0.5
      }
    },
    "5i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1.07,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "207": {
        "angle": 207,
        "lateral": 0.5,
        "distance": 2
      },
      "224": {
        "angle": 224,
        "lateral": 0.33,
        "distance": 0.7
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.7,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.56,
        "distance": 0.79
      }
    },
    "6i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1.07,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.7,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.56,
        "distance": 0.79
      }
    },
    "7i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1.07,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.7,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.56,
        "distance": 0.79
      }
    },
    "8i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.69,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.56,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "225": {
        "angle": 225,
        "lateral": 0.72,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.7,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.56,
        "distance": 0.79
      }
    },
    "9i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.69,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.56,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "225": {
        "angle": 225,
        "lateral": 0.72,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.7,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.56,
        "distance": 0.79
      }
    },
    "pw": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.69,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.56,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "225": {
        "angle": 225,
        "lateral": 0.72,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.7,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.56,
        "distance": 0.79
      }
    },
    "sw62": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.33
      },
      "45": {
        "angle": 45,
        "lateral": 0.335,
        "distance": 0.335
      },
      "69": {
        "angle": 69,
        "lateral": 0.536,
        "distance": 0.156
      },
      "90": {
        "angle": 90,
        "lateral": 0.81,
        "distance": 0
      },
      "105": {
        "angle": 105,
        "lateral": 0.5,
        "distance": 0.75
      },
      "135": {
        "angle": 135,
        "lateral": 0.66,
        "distance": 1
      },
      "140": {
        "angle": 140,
        "lateral": 0.38,
        "distance": 0.63
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.14
      },
      "225": {
        "angle": 225,
        "lateral": 0.43,
        "distance": 0.8
      },
      "260": {
        "angle": 260,
        "lateral": 0.68,
        "distance": 0.143
      },
      "270": {
        "angle": 270,
        "lateral": 0.5,
        "distance": 0
      },
      "281": {
        "angle": 281,
        "lateral": 0.4,
        "distance": 0
      },
      "305": {
        "angle": 305,
        "lateral": 0.4,
        "distance": 0.5
      },
      "315": {
        "angle": 315,
        "lateral": 0.355,
        "distance": 0.355
      }
    },
    "sw60": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.33
      },
      "45": {
        "angle": 45,
        "lateral": 0.335,
        "distance": 0.335
      },
      "69": {
        "angle": 69,
        "lateral": 0.536,
        "distance": 0.156
      },
      "90": {
        "angle": 90,
        "lateral": 0.81,
        "distance": 0
      },
      "105": {
        "angle": 105,
        "lateral": 0.5,
        "distance": 0.75
      },
      "135": {
        "angle": 135,
        "lateral": 0.66,
        "distance": 1
      },
      "140": {
        "angle": 140,
        "lateral": 0.38,
        "distance": 0.63
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.14
      },
      "225": {
        "angle": 225,
        "lateral": 0.43,
        "distance": 0.8
      },
      "260": {
        "angle": 260,
        "lateral": 0.68,
        "distance": 0.143
      },
      "270": {
        "angle": 270,
        "lateral": 0.5,
        "distance": 0
      },
      "281": {
        "angle": 281,
        "lateral": 0.4,
        "distance": 0
      },
      "305": {
        "angle": 305,
        "lateral": 0.4,
        "distance": 0.5
      },
      "315": {
        "angle": 315,
        "lateral": 0.355,
        "distance": 0.355
      }
    },
    "sw56": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.33
      },
      "45": {
        "angle": 45,
        "lateral": 0.335,
        "distance": 0.335
      },
      "69": {
        "angle": 69,
        "lateral": 0.536,
        "distance": 0.156
      },
      "90": {
        "angle": 90,
        "lateral": 0.81,
        "distance": 0
      },
      "105": {
        "angle": 105,
        "lateral": 0.5,
        "distance": 0.75
      },
      "135": {
        "angle": 135,
        "lateral": 0.66,
        "distance": 1
      },
      "140": {
        "angle": 140,
        "lateral": 0.38,
        "distance": 0.63
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.14
      },
      "225": {
        "angle": 225,
        "lateral": 0.43,
        "distance": 0.8
      },
      "260": {
        "angle": 260,
        "lateral": 0.68,
        "distance": 0.143
      },
      "270": {
        "angle": 270,
        "lateral": 0.5,
        "distance": 0
      },
      "281": {
        "angle": 281,
        "lateral": 0.4,
        "distance": 0
      },
      "305": {
        "angle": 305,
        "lateral": 0.4,
        "distance": 0.5
      },
      "315": {
        "angle": 315,
        "lateral": 0.355,
        "distance": 0.355
      }
    },
    "sw52": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.33
      },
      "45": {
        "angle": 45,
        "lateral": 0.335,
        "distance": 0.335
      },
      "69": {
        "angle": 69,
        "lateral": 0.536,
        "distance": 0.156
      },
      "90": {
        "angle": 90,
        "lateral": 0.81,
        "distance": 0
      },
      "105": {
        "angle": 105,
        "lateral": 0.5,
        "distance": 0.75
      },
      "135": {
        "angle": 135,
        "lateral": 0.66,
        "distance": 1
      },
      "140": {
        "angle": 140,
        "lateral": 0.38,
        "distance": 0.63
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.14
      },
      "225": {
        "angle": 225,
        "lateral": 0.43,
        "distance": 0.8
      },
      "260": {
        "angle": 260,
        "lateral": 0.68,
        "distance": 0.143
      },
      "270": {
        "angle": 270,
        "lateral": 0.5,
        "distance": 0
      },
      "281": {
        "angle": 281,
        "lateral": 0.4,
        "distance": 0
      },
      "305": {
        "angle": 305,
        "lateral": 0.4,
        "distance": 0.5
      },
      "315": {
        "angle": 315,
        "lateral": 0.355,
        "distance": 0.355
      }
    },
    "sw50": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.33
      },
      "45": {
        "angle": 45,
        "lateral": 0.335,
        "distance": 0.335
      },
      "69": {
        "angle": 69,
        "lateral": 0.536,
        "distance": 0.156
      },
      "90": {
        "angle": 90,
        "lateral": 0.81,
        "distance": 0
      },
      "105": {
        "angle": 105,
        "lateral": 0.5,
        "distance": 0.75
      },
      "135": {
        "angle": 135,
        "lateral": 0.66,
        "distance": 1
      },
      "140": {
        "angle": 140,
        "lateral": 0.38,
        "distance": 0.63
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.14
      },
      "225": {
        "angle": 225,
        "lateral": 0.43,
        "distance": 0.8
      },
      "260": {
        "angle": 260,
        "lateral": 0.68,
        "distance": 0.143
      },
      "270": {
        "angle": 270,
        "lateral": 0.5,
        "distance": 0
      },
      "281": {
        "angle": 281,
        "lateral": 0.4,
        "distance": 0
      },
      "305": {
        "angle": 305,
        "lateral": 0.4,
        "distance": 0.5
      },
      "315": {
        "angle": 315,
        "lateral": 0.355,
        "distance": 0.355
      }
    }
  },
  "medium": {
    "driver": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.73,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.907,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.78,
        "distance": 0.79
      }
    },
    "3w": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.73,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.907,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.78,
        "distance": 0.79
      }
    },
    "5w": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.73,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.907,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.78,
        "distance": 0.79
      }
    },
    "2h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.73,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.907,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.78,
        "distance": 0.79
      }
    },
    "3h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.73,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.907,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.78,
        "distance": 0.79
      }
    },
    "4h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.73,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.907,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.78,
        "distance": 0.79
      }
    },
    "5h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.73,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.907,
        "distance": 0.67
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.2
      },
      "225": {
        "angle": 225,
        "lateral": 0.9,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.78,
        "distance": 0.79
      }
    },
    "2i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.964,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2
      },
      "225": {
        "angle": 225,
        "lateral": 0.85,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.07,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.555,
        "distance": 0.79
      }
    },
    "3i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.964,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2
      },
      "225": {
        "angle": 225,
        "lateral": 0.85,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.07,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.555,
        "distance": 0.79
      }
    },
    "4i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.964,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2
      },
      "225": {
        "angle": 225,
        "lateral": 0.85,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.07,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.555,
        "distance": 0.79
      }
    },
    "5i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.964,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2
      },
      "225": {
        "angle": 225,
        "lateral": 0.85,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.07,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.555,
        "distance": 0.79
      }
    },
    "6i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.964,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2
      },
      "225": {
        "angle": 225,
        "lateral": 0.85,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.07,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.555,
        "distance": 0.79
      }
    },
    "7i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.5,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.964,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2
      },
      "225": {
        "angle": 225,
        "lateral": 0.85,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.07,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.555,
        "distance": 0.79
      }
    },
    "8i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.44,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.912,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.782,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 0.93
      },
      "225": {
        "angle": 225,
        "lateral": 0.507,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.912,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.525,
        "distance": 0.79
      }
    },
    "9i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.44,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.912,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.782,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 0.93
      },
      "225": {
        "angle": 225,
        "lateral": 0.507,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.912,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.525,
        "distance": 0.79
      }
    },
    "pw": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.79
      },
      "45": {
        "angle": 45,
        "lateral": 0.44,
        "distance": 0.79
      },
      "90": {
        "angle": 90,
        "lateral": 0.912,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.782,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 0.93
      },
      "225": {
        "angle": 225,
        "lateral": 0.507,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 0.912,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.525,
        "distance": 0.79
      }
    },
    "sw62": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.33
      },
      "45": {
        "angle": 45,
        "lateral": 0.485,
        "distance": 0.335
      },
      "90": {
        "angle": 90,
        "lateral": 0.583,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.547,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.14
      },
      "225": {
        "angle": 225,
        "lateral": 0.66,
        "distance": 0.8
      },
      "260": {
        "angle": 260,
        "lateral": 0.68,
        "distance": 0.143
      },
      "270": {
        "angle": 270,
        "lateral": 0.539,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.318,
        "distance": 0.355
      }
    },
    "sw60": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.33
      },
      "45": {
        "angle": 45,
        "lateral": 0.485,
        "distance": 0.335
      },
      "90": {
        "angle": 90,
        "lateral": 0.583,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.547,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.14
      },
      "225": {
        "angle": 225,
        "lateral": 0.66,
        "distance": 0.8
      },
      "260": {
        "angle": 260,
        "lateral": 0.68,
        "distance": 0.143
      },
      "270": {
        "angle": 270,
        "lateral": 0.539,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.318,
        "distance": 0.355
      }
    },
    "sw56": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.33
      },
      "45": {
        "angle": 45,
        "lateral": 0.485,
        "distance": 0.335
      },
      "90": {
        "angle": 90,
        "lateral": 0.583,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.547,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.87
      },
      "225": {
        "angle": 225,
        "lateral": 0.66,
        "distance": 0.8
      },
      "260": {
        "angle": 260,
        "lateral": 0.68,
        "distance": 0.143
      },
      "270": {
        "angle": 270,
        "lateral": 0.539,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.318,
        "distance": 0.355
      }
    },
    "sw52": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.33
      },
      "45": {
        "angle": 45,
        "lateral": 0.485,
        "distance": 0.335
      },
      "90": {
        "angle": 90,
        "lateral": 0.583,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.547,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.14
      },
      "225": {
        "angle": 225,
        "lateral": 0.66,
        "distance": 0.8
      },
      "260": {
        "angle": 260,
        "lateral": 0.68,
        "distance": 0.143
      },
      "270": {
        "angle": 270,
        "lateral": 0.539,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.318,
        "distance": 0.355
      }
    },
    "sw50": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.33
      },
      "45": {
        "angle": 45,
        "lateral": 0.485,
        "distance": 0.335
      },
      "90": {
        "angle": 90,
        "lateral": 0.583,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.547,
        "distance": 1
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.14
      },
      "225": {
        "angle": 225,
        "lateral": 0.66,
        "distance": 0.8
      },
      "260": {
        "angle": 260,
        "lateral": 0.68,
        "distance": 0.143
      },
      "270": {
        "angle": 270,
        "lateral": 0.539,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.318,
        "distance": 0.355
      }
    }
  },
  "high": {
    "driver": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.89
      },
      "45": {
        "angle": 45,
        "lateral": 0.58,
        "distance": 1.2
      },
      "90": {
        "angle": 90,
        "lateral": 1.033,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.7,
        "distance": 0.95
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "225": {
        "angle": 225,
        "lateral": 0.708,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.107,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.677,
        "distance": 0.7
      }
    },
    "3w": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.89
      },
      "45": {
        "angle": 45,
        "lateral": 0.58,
        "distance": 0.685
      },
      "90": {
        "angle": 90,
        "lateral": 1.033,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.7,
        "distance": 0.95
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "225": {
        "angle": 225,
        "lateral": 0.708,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.107,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.677,
        "distance": 0.685
      }
    },
    "5w": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.89
      },
      "45": {
        "angle": 45,
        "lateral": 0.58,
        "distance": 0.685
      },
      "90": {
        "angle": 90,
        "lateral": 1.033,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.7,
        "distance": 0.95
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.5
      },
      "225": {
        "angle": 225,
        "lateral": 0.708,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.107,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.677,
        "distance": 0.685
      }
    },
    "2h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7
      },
      "45": {
        "angle": 45,
        "lateral": 0.58,
        "distance": 0.65
      },
      "90": {
        "angle": 90,
        "lateral": 1.033,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.7,
        "distance": 0.8
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.3
      },
      "225": {
        "angle": 225,
        "lateral": 0.708,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.107,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.677,
        "distance": 0.4
      }
    },
    "3h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7
      },
      "45": {
        "angle": 45,
        "lateral": 0.58,
        "distance": 0.65
      },
      "90": {
        "angle": 90,
        "lateral": 1.033,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.7,
        "distance": 0.8
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.3
      },
      "225": {
        "angle": 225,
        "lateral": 0.708,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.107,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.677,
        "distance": 0.4
      }
    },
    "4h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7
      },
      "45": {
        "angle": 45,
        "lateral": 0.58,
        "distance": 0.65
      },
      "90": {
        "angle": 90,
        "lateral": 1.033,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.7,
        "distance": 0.8
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.3
      },
      "225": {
        "angle": 225,
        "lateral": 0.708,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.107,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.677,
        "distance": 0.4
      }
    },
    "5h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7
      },
      "45": {
        "angle": 45,
        "lateral": 0.58,
        "distance": 0.65
      },
      "90": {
        "angle": 90,
        "lateral": 1.033,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.7,
        "distance": 0.8
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.3
      },
      "225": {
        "angle": 225,
        "lateral": 0.708,
        "distance": 1
      },
      "270": {
        "angle": 270,
        "lateral": 1.107,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.677,
        "distance": 0.4
      }
    },
    "2i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.55
      },
      "45": {
        "angle": 45,
        "lateral": 0.508,
        "distance": 0.4
      },
      "90": {
        "angle": 90,
        "lateral": 0.89,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.888,
        "distance": 1.215
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.755
      },
      "225": {
        "angle": 225,
        "lateral": 0.757,
        "distance": 1.35
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.57,
        "distance": 0.4
      }
    },
    "3i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.55
      },
      "45": {
        "angle": 45,
        "lateral": 0.508,
        "distance": 0.4
      },
      "90": {
        "angle": 90,
        "lateral": 0.89,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.888,
        "distance": 1.215
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.755
      },
      "225": {
        "angle": 225,
        "lateral": 0.757,
        "distance": 1.35
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.57,
        "distance": 0.4
      }
    },
    "4i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.55
      },
      "45": {
        "angle": 45,
        "lateral": 0.508,
        "distance": 0.4
      },
      "90": {
        "angle": 90,
        "lateral": 0.89,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.888,
        "distance": 1.215
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.755
      },
      "225": {
        "angle": 225,
        "lateral": 0.757,
        "distance": 1.35
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.57,
        "distance": 0.4
      }
    },
    "5i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.55
      },
      "45": {
        "angle": 45,
        "lateral": 0.508,
        "distance": 0.4
      },
      "90": {
        "angle": 90,
        "lateral": 0.89,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.888,
        "distance": 1.215
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.755
      },
      "225": {
        "angle": 225,
        "lateral": 0.757,
        "distance": 1.35
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.57,
        "distance": 0.4
      }
    },
    "6i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.55
      },
      "45": {
        "angle": 45,
        "lateral": 0.508,
        "distance": 0.4
      },
      "90": {
        "angle": 90,
        "lateral": 0.89,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.888,
        "distance": 1.485
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.755
      },
      "225": {
        "angle": 225,
        "lateral": 0.757,
        "distance": 1.485
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.57,
        "distance": 0.4
      }
    },
    "7i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.55
      },
      "45": {
        "angle": 45,
        "lateral": 0.508,
        "distance": 0.4
      },
      "90": {
        "angle": 90,
        "lateral": 0.89,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.888,
        "distance": 1.485
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.755
      },
      "225": {
        "angle": 225,
        "lateral": 0.757,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 1,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.57,
        "distance": 0.4
      }
    },
    "8i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.55
      },
      "45": {
        "angle": 45,
        "lateral": 0.367,
        "distance": 0.4
      },
      "90": {
        "angle": 90,
        "lateral": 0.75,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.79,
        "distance": 1.485
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.89
      },
      "225": {
        "angle": 225,
        "lateral": 0.672,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 0.843,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.49,
        "distance": 0.4
      }
    },
    "9i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.59
      },
      "45": {
        "angle": 45,
        "lateral": 0.367,
        "distance": 0.45
      },
      "90": {
        "angle": 90,
        "lateral": 0.75,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.79,
        "distance": 1.485
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.89
      },
      "225": {
        "angle": 225,
        "lateral": 0.672,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 0.843,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.49,
        "distance": 0.45
      }
    },
    "pw": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.59
      },
      "45": {
        "angle": 45,
        "lateral": 0.367,
        "distance": 0.45
      },
      "90": {
        "angle": 90,
        "lateral": 0.75,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.79,
        "distance": 1.485
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2.05
      },
      "225": {
        "angle": 225,
        "lateral": 0.672,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 0.843,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.49,
        "distance": 0.45
      }
    },
    "sw62": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.18
      },
      "45": {
        "angle": 45,
        "lateral": 0.221,
        "distance": 0.05
      },
      "90": {
        "angle": 90,
        "lateral": 0.43,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.5,
        "distance": 0.17
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 0.4
      },
      "225": {
        "angle": 225,
        "lateral": 0.49,
        "distance": 0.4
      },
      "270": {
        "angle": 270,
        "lateral": 0.521,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.236,
        "distance": 0.05
      }
    },
    "sw60": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.18
      },
      "45": {
        "angle": 45,
        "lateral": 0.221,
        "distance": 0.05
      },
      "90": {
        "angle": 90,
        "lateral": 0.43,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.5,
        "distance": 0.17
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 0.4
      },
      "225": {
        "angle": 225,
        "lateral": 0.49,
        "distance": 0.4
      },
      "270": {
        "angle": 270,
        "lateral": 0.521,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.236,
        "distance": 0.05
      }
    },
    "sw56": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.59
      },
      "45": {
        "angle": 45,
        "lateral": 0.221,
        "distance": 0.15
      },
      "90": {
        "angle": 90,
        "lateral": 0.43,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.5,
        "distance": 0.65
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1
      },
      "225": {
        "angle": 225,
        "lateral": 0.49,
        "distance": 0.9
      },
      "270": {
        "angle": 270,
        "lateral": 0.521,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.236,
        "distance": 0.15
      }
    },
    "sw52": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.59
      },
      "45": {
        "angle": 45,
        "lateral": 0.221,
        "distance": 0.18
      },
      "90": {
        "angle": 90,
        "lateral": 0.43,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.5,
        "distance": 0.71
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 0.99
      },
      "225": {
        "angle": 225,
        "lateral": 0.49,
        "distance": 0.9
      },
      "270": {
        "angle": 270,
        "lateral": 0.521,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.236,
        "distance": 0.18
      }
    },
    "sw50": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.59
      },
      "45": {
        "angle": 45,
        "lateral": 0.221,
        "distance": 0.18
      },
      "90": {
        "angle": 90,
        "lateral": 0.43,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.5,
        "distance": 0.71
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 0.99
      },
      "225": {
        "angle": 225,
        "lateral": 0.49,
        "distance": 0.9
      },
      "270": {
        "angle": 270,
        "lateral": 0.521,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.236,
        "distance": 0.18
      }
    }
  },
  "veryHigh": {
    "driver": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7467
      },
      "45": {
        "angle": 45,
        "lateral": 0.688,
        "distance": 0.6
      },
      "90": {
        "angle": 90,
        "lateral": 1.1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.81,
        "distance": 1.3
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.65
      },
      "225": {
        "angle": 225,
        "lateral": 0.7547,
        "distance": 1.2
      },
      "270": {
        "angle": 270,
        "lateral": 1.1153,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.5967,
        "distance": 0.6
      }
    },
    "3w": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7467
      },
      "45": {
        "angle": 45,
        "lateral": 0.688,
        "distance": 0.6
      },
      "90": {
        "angle": 90,
        "lateral": 1.1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.81,
        "distance": 1.3
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.65
      },
      "225": {
        "angle": 225,
        "lateral": 0.7547,
        "distance": 1.2
      },
      "270": {
        "angle": 270,
        "lateral": 1.1153,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.5967,
        "distance": 0.6
      }
    },
    "5w": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7467
      },
      "45": {
        "angle": 45,
        "lateral": 0.688,
        "distance": 0.6
      },
      "90": {
        "angle": 90,
        "lateral": 1.1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.81,
        "distance": 1.3
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.65
      },
      "225": {
        "angle": 225,
        "lateral": 0.7547,
        "distance": 1.2
      },
      "270": {
        "angle": 270,
        "lateral": 1.1153,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.5967,
        "distance": 0.6
      }
    },
    "2h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7467
      },
      "45": {
        "angle": 45,
        "lateral": 0.688,
        "distance": 0.6
      },
      "90": {
        "angle": 90,
        "lateral": 1.1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.81,
        "distance": 1.3
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.65
      },
      "225": {
        "angle": 225,
        "lateral": 0.7547,
        "distance": 1.2
      },
      "270": {
        "angle": 270,
        "lateral": 1.1153,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.5967,
        "distance": 0.6
      }
    },
    "3h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7467
      },
      "45": {
        "angle": 45,
        "lateral": 0.688,
        "distance": 0.6
      },
      "90": {
        "angle": 90,
        "lateral": 1.1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.81,
        "distance": 1.3
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.65
      },
      "225": {
        "angle": 225,
        "lateral": 0.7547,
        "distance": 1.2
      },
      "270": {
        "angle": 270,
        "lateral": 1.1153,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.5967,
        "distance": 0.6
      }
    },
    "4h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7467
      },
      "45": {
        "angle": 45,
        "lateral": 0.688,
        "distance": 0.6
      },
      "90": {
        "angle": 90,
        "lateral": 1.1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.81,
        "distance": 1.3
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.65
      },
      "225": {
        "angle": 225,
        "lateral": 0.7547,
        "distance": 1.2
      },
      "270": {
        "angle": 270,
        "lateral": 1.1153,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.5967,
        "distance": 0.6
      }
    },
    "5h": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.7467
      },
      "45": {
        "angle": 45,
        "lateral": 0.688,
        "distance": 0.6
      },
      "90": {
        "angle": 90,
        "lateral": 1.1,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.81,
        "distance": 1.3
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.65
      },
      "225": {
        "angle": 225,
        "lateral": 0.7547,
        "distance": 1.2
      },
      "270": {
        "angle": 270,
        "lateral": 1.1153,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.5967,
        "distance": 0.6
      }
    },
    "2i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.516,
        "distance": 0.35
      },
      "80": {
        "angle": 80,
        "lateral": 1.2185,
        "distance": 0.078
      },
      "90": {
        "angle": 90,
        "lateral": 1.029,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.118,
        "distance": 1.8225
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2.025
      },
      "225": {
        "angle": 225,
        "lateral": 0.9814,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 1.3954,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.4893,
        "distance": 0.35
      }
    },
    "3i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.516,
        "distance": 0.35
      },
      "80": {
        "angle": 80,
        "lateral": 1.2185,
        "distance": 0.078
      },
      "90": {
        "angle": 90,
        "lateral": 1.029,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.118,
        "distance": 1.8225
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2.025
      },
      "225": {
        "angle": 225,
        "lateral": 0.9814,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 1.3954,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.4893,
        "distance": 0.35
      }
    },
    "4i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.516,
        "distance": 0.35
      },
      "80": {
        "angle": 80,
        "lateral": 1.2185,
        "distance": 0.078
      },
      "90": {
        "angle": 90,
        "lateral": 1.029,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.118,
        "distance": 1.8225
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2.025
      },
      "225": {
        "angle": 225,
        "lateral": 0.9814,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 1.3954,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.4893,
        "distance": 0.35
      }
    },
    "5i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.516,
        "distance": 0.35
      },
      "80": {
        "angle": 80,
        "lateral": 1.2185,
        "distance": 0.078
      },
      "90": {
        "angle": 90,
        "lateral": 1.029,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.118,
        "distance": 1.8225
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2.025
      },
      "225": {
        "angle": 225,
        "lateral": 0.9814,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 1.3954,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.4893,
        "distance": 0.35
      }
    },
    "6i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.516,
        "distance": 0.35
      },
      "80": {
        "angle": 80,
        "lateral": 1.2185,
        "distance": 0.078
      },
      "90": {
        "angle": 90,
        "lateral": 1.029,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.118,
        "distance": 1.8225
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2.025
      },
      "225": {
        "angle": 225,
        "lateral": 0.9814,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 1.3954,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.4893,
        "distance": 0.35
      }
    },
    "7i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.516,
        "distance": 0.35
      },
      "80": {
        "angle": 80,
        "lateral": 1.2185,
        "distance": 0.078
      },
      "90": {
        "angle": 90,
        "lateral": 1.029,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 1.118,
        "distance": 1.8225
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2.025
      },
      "225": {
        "angle": 225,
        "lateral": 0.9814,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 1.3954,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.4893,
        "distance": 0.35
      }
    },
    "8i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.4,
        "distance": 0.35
      },
      "90": {
        "angle": 90,
        "lateral": 0.875,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.6825,
        "distance": 1.6335
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2.025
      },
      "225": {
        "angle": 225,
        "lateral": 0.8815,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 0.84,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.6105,
        "distance": 0.35
      }
    },
    "9i": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.4,
        "distance": 0.35
      },
      "90": {
        "angle": 90,
        "lateral": 0.875,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.6825,
        "distance": 1.6335
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2.025
      },
      "225": {
        "angle": 225,
        "lateral": 0.8815,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 0.84,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.6105,
        "distance": 0.35
      }
    },
    "pw": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.4,
        "distance": 0.35
      },
      "90": {
        "angle": 90,
        "lateral": 0.875,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.6825,
        "distance": 1.6335
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 2.025
      },
      "225": {
        "angle": 225,
        "lateral": 0.8815,
        "distance": 1.755
      },
      "270": {
        "angle": 270,
        "lateral": 0.84,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.6105,
        "distance": 0.35
      }
    },
    "sw62": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.2707,
        "distance": 0.35
      },
      "90": {
        "angle": 90,
        "lateral": 0.6733,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.54,
        "distance": 1.0067
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.1867
      },
      "225": {
        "angle": 225,
        "lateral": 0.62,
        "distance": 1.06
      },
      "270": {
        "angle": 270,
        "lateral": 0.7247,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.345,
        "distance": 0.35
      }
    },
    "sw60": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.2707,
        "distance": 0.35
      },
      "90": {
        "angle": 90,
        "lateral": 0.6733,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.54,
        "distance": 1.0067
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.1867
      },
      "225": {
        "angle": 225,
        "lateral": 0.62,
        "distance": 1.06
      },
      "270": {
        "angle": 270,
        "lateral": 0.7247,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.345,
        "distance": 0.35
      }
    },
    "sw56": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.2707,
        "distance": 0.35
      },
      "90": {
        "angle": 90,
        "lateral": 0.6733,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.54,
        "distance": 1.0067
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.1867
      },
      "225": {
        "angle": 225,
        "lateral": 0.62,
        "distance": 1.06
      },
      "270": {
        "angle": 270,
        "lateral": 0.7247,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.345,
        "distance": 0.35
      }
    },
    "sw52": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.2707,
        "distance": 0.35
      },
      "90": {
        "angle": 90,
        "lateral": 0.6733,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.54,
        "distance": 1.0067
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.1867
      },
      "225": {
        "angle": 225,
        "lateral": 0.62,
        "distance": 1.06
      },
      "270": {
        "angle": 270,
        "lateral": 0.7247,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.345,
        "distance": 0.35
      }
    },
    "sw50": {
      "0": {
        "angle": 0,
        "lateral": 0,
        "distance": 0.37
      },
      "45": {
        "angle": 45,
        "lateral": 0.2707,
        "distance": 0.35
      },
      "90": {
        "angle": 90,
        "lateral": 0.6733,
        "distance": 0
      },
      "135": {
        "angle": 135,
        "lateral": 0.54,
        "distance": 1.0067
      },
      "180": {
        "angle": 180,
        "lateral": 0,
        "distance": 1.1867
      },
      "225": {
        "angle": 225,
        "lateral": 0.62,
        "distance": 1.06
      },
      "270": {
        "angle": 270,
        "lateral": 0.7247,
        "distance": 0
      },
      "315": {
        "angle": 315,
        "lateral": 0.345,
        "distance": 0.35
      }
    }
  }
};

export const CLUB_GROUP: Record<string, ClubGroupKey> = {
  "driver": "driver",
  "3w": "driver",
  "5w": "driver",
  "2h": "driver",
  "3h": "driver",
  "4h": "driver",
  "5h": "driver",
  "2i": "irons",
  "3i": "irons",
  "4i": "irons",
  "5i": "irons",
  "6i": "irons",
  "7i": "irons",
  "8i": "shortIron",
  "9i": "shortIron",
  "pw": "shortIron",
  "sw50": "swLow",
  "sw52": "swLow",
  "sw56": "sw",
  "sw60": "sw",
  "sw62": "sw"
};

export const GROUP_LATERAL: Record<ClubGroupKey, Record<number, number>> = {
  "driver": {
    "0": 0,
    "45": 1,
    "90": 1,
    "135": 1,
    "180": 0,
    "225": 1,
    "270": 1,
    "315": 1
  },
  "irons": {
    "0": 0,
    "45": 0.516,
    "90": 1.029,
    "135": 0.8767,
    "180": 0,
    "225": 0.79,
    "270": 1.1233,
    "315": 0.4893
  },
  "shortIron": {
    "0": 0,
    "45": 0.4,
    "90": 0.875,
    "135": 0.6825,
    "180": 0,
    "225": 0.715,
    "270": 0.84,
    "315": 0.6105
  },
  "sw": {
    "0": 0,
    "45": 0.45,
    "90": 0.52,
    "135": 0.45,
    "180": 0,
    "225": 0.45,
    "270": 0.52,
    "315": 0.45
  },
  "swLow": {
    "0": 0,
    "45": 0.45,
    "90": 0.52,
    "135": 0.45,
    "180": 0,
    "225": 0.45,
    "270": 0.52,
    "315": 0.45
  }
};

export const MODE_SCALE: Partial<Record<ClubGroupKey, Record<WindModeKey, number>>> = {
  "irons": {
    "lowmed": 1,
    "high": 1.2075,
    "veryhigh": 1.342
  },
  "shortIron": {
    "lowmed": 1.10285,
    "high": 1.2075,
    "veryhigh": 1.342
  },
  "sw": {
    "lowmed": 1,
    "high": 1.2075,
    "veryhigh": 1.342
  },
  "swLow": {
    "lowmed": 1,
    "high": 1.2075,
    "veryhigh": 1.342
  }
};

export const LATERAL_OVERRIDES: Partial<
  Record<ClubGroupKey, Partial<Record<WindModeKey, Record<number, number>>>>
> = {
  "irons": {
    "lowmed": {
      "45": 0.62,
      "225": 0.91,
      "270": 0.918,
      "315": 0.4
    },
    "high": {
      "90": 1.064,
      "270": 0.919,
      "315": 0.64
    },
    "veryhigh": {
      "90": 1.17,
      "270": 1.011,
      "315": 0.71
    }
  },
  "shortIron": {
    "lowmed": {
      "45": 0.484,
      "90": 0.657,
      "135": 0.548,
      "225": 0.757,
      "270": 0.806,
      "315": 0.646
    }
  },
  "swLow": {
    "veryhigh": {
      "45": 0.575,
      "90": 0.941,
      "135": 0.575
    }
  }
};

const SHORT_IRON_GROUPS = new Set<ClubGroupKey>(["shortIron"]);

function windBandFromSpeed(windSpeedMph: number): WindBandKey {
  if (windSpeedMph <= 7) return "low";
  if (windSpeedMph <= 13) return "medium";
  if (windSpeedMph <= 17) return "high";
  return "veryHigh";
}

function interpolateByAngle(
  pointsByAngle: Record<number, WindAnglePoint>,
  windDirectionDeg: number
): WindAnglePoint | null {
  const sortedAngles = Object.keys(pointsByAngle)
    .map(Number)
    .sort((a, b) => a - b);
  if (sortedAngles.length === 0) return null;
  if (pointsByAngle[windDirectionDeg]) return pointsByAngle[windDirectionDeg];

  const normalized = ((windDirectionDeg % 360) + 360) % 360;
  let lower = -1;
  let upper = -1;
  for (let i = 0; i < sortedAngles.length; i++) {
    if (sortedAngles[i] <= normalized) lower = sortedAngles[i];
    if (sortedAngles[i] >= normalized && upper === -1) upper = sortedAngles[i];
  }
  if (lower === -1) lower = sortedAngles[sortedAngles.length - 1];
  if (upper === -1) upper = sortedAngles[0];
  if (lower === upper) return pointsByAngle[lower];

  let span = upper - lower;
  let delta = normalized - lower;
  if (span < 0) {
    span += 360;
    if (delta < 0) delta += 360;
  }
  const ratio = span === 0 ? 0 : delta / span;
  const p0 = pointsByAngle[lower];
  const p1 = pointsByAngle[upper];
  return {
    angle: windDirectionDeg,
    lateral: p0.lateral + ratio * (p1.lateral - p0.lateral),
    distance: p0.distance + ratio * (p1.distance - p0.distance),
  };
}

export function findClosestTestShot(
  clubId: string,
  windDirectionDeg: number,
  windSpeedMph: number,
  windMode?: WindModeKey
): WindAnglePoint | null {
  const band: WindBandKey =
    windMode === "high"
      ? "high"
      : windMode === "veryhigh"
        ? "veryHigh"
        : windMode === "lowmed"
          ? windSpeedMph <= 7
            ? "low"
            : "medium"
          : windBandFromSpeed(windSpeedMph);
  const bandTable = WIND_DISTANCE_TABLES[band];
  if (!bandTable) return null;
  const clubTable = bandTable[clubId];
  return clubTable ? interpolateByAngle(clubTable, windDirectionDeg) : null;
}

export function getAveragedLateral(
  clubId: string,
  windDirectionDeg: number,
  windMode: WindModeKey = "lowmed"
): number {
  const group = CLUB_GROUP[clubId];
  if (!group) return 0;
  const baseAngles = GROUP_LATERAL[group];
  if (!baseAngles) return 0;
  const scale = MODE_SCALE[group]?.[windMode] ?? 1;
  const overrides = LATERAL_OVERRIDES[group]?.[windMode];
  const points: Record<number, WindAnglePoint> = {};

  if (SHORT_IRON_GROUPS.has(group) && windMode !== "lowmed") {
    const lowMedScale = MODE_SCALE[group]?.lowmed ?? 1;
    const lowMedOverrides = LATERAL_OVERRIDES[group]?.lowmed;
    for (const angle of Object.keys(baseAngles).map(Number)) {
      const baseVal = lowMedOverrides?.[angle] ?? baseAngles[angle] * lowMedScale;
      points[angle] = { angle, lateral: baseVal * scale, distance: 0 };
    }
  } else {
    for (const angle of Object.keys(baseAngles).map(Number)) {
      points[angle] = {
        angle,
        lateral: overrides?.[angle] ?? baseAngles[angle] * scale,
        distance: 0,
      };
    }
  }

  const result = interpolateByAngle(points, windDirectionDeg);
  return result ? result.lateral : 0;
}
