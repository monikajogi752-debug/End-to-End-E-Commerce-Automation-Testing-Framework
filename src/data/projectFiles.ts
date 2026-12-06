import { ProjectFile } from '../types/framework';
import { PROJECT_FILES_PART_1 } from './projectFilesPart1';
import { PROJECT_FILES_PART_2 } from './projectFilesPart2';
import { PROJECT_FILES_PART_3 } from './projectFilesPart3';

export const ALL_PROJECT_FILES: ProjectFile[] = [
  ...PROJECT_FILES_PART_1,
  ...PROJECT_FILES_PART_2,
  ...PROJECT_FILES_PART_3,
];
