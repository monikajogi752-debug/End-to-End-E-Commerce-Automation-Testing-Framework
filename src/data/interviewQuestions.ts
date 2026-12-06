import { InterviewQuestion } from '../types/framework';
import { SELENIUM_AND_TESTNG_QUESTIONS } from './interviewQuestionsPart1';
import { FRAMEWORK_AND_SCENARIO_QUESTIONS } from './interviewQuestionsPart2';

export const ALL_INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  ...SELENIUM_AND_TESTNG_QUESTIONS,
  ...FRAMEWORK_AND_SCENARIO_QUESTIONS,
];
