// Tool part type definitions for better type safety

export interface WeatherToolPart {
  type: "tool-weather";
  toolCallId: string;
  state: "input-available" | "executing" | "output-available" | "error";
  input: {
    location: string;
  };
  output?: {
    location: string;
    temperature: number;
  };
  callProviderMetadata?: any;
}

export interface TemperatureConverterToolPart {
  type: "tool-convertFahrenheitToCelsius";
  toolCallId: string;
  state: "input-available" | "executing" | "output-available" | "error";
  input: {
    temperature: number;
  };
  output?: {
    celsius: number;
  };
  callProviderMetadata?: any;
}

export interface TextPart {
  type: "text";
  text: string;
}

export type MessagePart =
  | WeatherToolPart
  | TemperatureConverterToolPart
  | TextPart;
