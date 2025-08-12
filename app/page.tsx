"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import WeatherDisplay from "../components/WeatherDisplay";
import TemperatureConverter from "../components/TemperatureConverter";
import WeatherSkeleton from "../components/WeatherSkeleton";
import TemperatureSkeleton from "../components/TemperatureSkeleton";
import type {
  MessagePart,
  WeatherToolPart,
  TemperatureConverterToolPart,
} from "../types/toolTypes";

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage } = useChat();
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">HAI</span>
              </div>
              <span className="font-semibold text-gray-900">HanzoAI</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 text-sm font-medium"
              >
                Dashboard
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 text-sm font-medium"
              >
                Features
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-gray-900 text-sm font-medium"
              >
                About
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex flex-col space-y-6">
          {/* Hero Section */}
          {messages.length === 0 && (
            <div className="text-center py-16">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                HanzoAI
                <br />
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Get weather information, convert temperatures, and more with our
                AI-powered assistant.
              </p>
              <div className="flex justify-center space-x-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                  Weather Tools
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  Temperature Conversion
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  AI Chat
                </span>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className="bg-white rounded-lg border border-gray-200 shadow-sm"
              >
                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        message.role === "user"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {message.role === "user" ? "U" : "AI"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 mb-2">
                        {message.role === "user" ? "You" : "AI Assistant"}
                      </div>
                      <div className="space-y-3">
                        {message.parts.map((part, i) => {
                          switch (part.type) {
                            case "text":
                              return (
                                <div
                                  key={`${message.id}-${i}`}
                                  className="text-gray-700 leading-relaxed"
                                >
                                  {part.text}
                                </div>
                              );
                            case "tool-weather":
                              const weatherPart = part as WeatherToolPart;
                              switch (weatherPart.state) {
                                case "output-available":
                                  if (
                                    weatherPart.output?.location &&
                                    weatherPart.output?.temperature !==
                                      undefined
                                  ) {
                                    return (
                                      <WeatherDisplay
                                        key={`${message.id}-${i}`}
                                        location={weatherPart.output.location}
                                        temperature={
                                          weatherPart.output.temperature
                                        }
                                      />
                                    );
                                  }
                                  return null;
                                case "input-available":
                                  return (
                                    <div
                                      key={`${message.id}-${i}`}
                                      className="bg-blue-50 p-4 rounded-lg border border-blue-100"
                                    >
                                      <div className="flex items-center">
                                        <div className="animate-pulse rounded-full h-3 w-3 bg-blue-500 mr-3"></div>
                                        <span className="text-sm text-blue-700 font-medium">
                                          Getting weather for{" "}
                                          {weatherPart.input?.location ||
                                            "location"}
                                          ...
                                        </span>
                                      </div>
                                    </div>
                                  );
                                case "executing":
                                  return (
                                    <WeatherSkeleton
                                      key={`${message.id}-${i}`}
                                      location={weatherPart.input?.location}
                                    />
                                  );
                                case "error":
                                  return (
                                    <div
                                      key={`${message.id}-${i}`}
                                      className="bg-red-50 p-4 rounded-lg border border-red-100"
                                    >
                                      <span className="text-sm text-red-700 font-medium">
                                        Error getting weather data
                                      </span>
                                    </div>
                                  );
                                default:
                                  return (
                                    <div
                                      key={`${message.id}-${i}`}
                                      className="bg-blue-50 p-4 rounded-lg border border-blue-100"
                                    >
                                      <div className="flex items-center">
                                        <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-600 mr-3"></div>
                                        <span className="text-sm text-blue-700 font-medium">
                                          Preparing weather request...
                                        </span>
                                      </div>
                                    </div>
                                  );
                              }
                              break;
                            case "tool-convertFahrenheitToCelsius":
                              const converterPart =
                                part as TemperatureConverterToolPart;
                              switch (converterPart.state) {
                                case "output-available":
                                  if (
                                    converterPart.input?.temperature !==
                                      undefined &&
                                    converterPart.output?.celsius !== undefined
                                  ) {
                                    return (
                                      <TemperatureConverter
                                        key={`${message.id}-${i}`}
                                        celsius={
                                          converterPart.input.temperature
                                        }
                                        fahrenheit={
                                          converterPart.output.celsius
                                        }
                                      />
                                    );
                                  }
                                  return null;
                                case "input-available":
                                  return (
                                    <div
                                      key={`${message.id}-${i}`}
                                      className="bg-orange-50 p-4 rounded-lg border border-orange-100"
                                    >
                                      <div className="flex items-center">
                                        <div className="animate-pulse rounded-full h-3 w-3 bg-orange-500 mr-3"></div>
                                        <span className="text-sm text-orange-700 font-medium">
                                          Converting{" "}
                                          {converterPart.input?.temperature !==
                                          undefined
                                            ? `${converterPart.input.temperature}°F`
                                            : "temperature"}{" "}
                                          to Celsius...
                                        </span>
                                      </div>
                                    </div>
                                  );
                                case "executing":
                                  return (
                                    <TemperatureSkeleton
                                      key={`${message.id}-${i}`}
                                      temperature={
                                        converterPart.input?.temperature
                                      }
                                    />
                                  );
                                case "error":
                                  return (
                                    <div
                                      key={`${message.id}-${i}`}
                                      className="bg-red-50 p-4 rounded-lg border border-red-100"
                                    >
                                      <span className="text-sm text-red-700 font-medium">
                                        Error converting temperature
                                      </span>
                                    </div>
                                  );
                                default:
                                  return (
                                    <div
                                      key={`${message.id}-${i}`}
                                      className="bg-orange-50 p-4 rounded-lg border border-orange-100"
                                    >
                                      <div className="flex items-center">
                                        <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-orange-600 mr-3"></div>
                                        <span className="text-sm text-orange-700 font-medium">
                                          Preparing temperature conversion...
                                        </span>
                                      </div>
                                    </div>
                                  );
                              }
                              break;
                          }
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage({ text: input });
              setInput("");
            }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex space-x-4">
              <input
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-gray-900 placeholder-gray-500"
                value={input}
                placeholder="Ask about weather, convert temperatures, or chat with AI..."
                onChange={(e) => setInput(e.currentTarget.value)}
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="px-6 py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
