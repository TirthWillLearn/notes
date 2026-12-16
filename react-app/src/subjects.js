// Single source of truth for every subject on the site.
// Adding a new subject = add a folder in src/data/<slug>/ (theory/programs/quiz .json) and one entry here.
import python_theory from './data/python/theory.json'
import python_programs from './data/python/programs.json'
import python_quiz from './data/python/quiz.json'
import mysql_theory from './data/mysql/theory.json'
import mysql_programs from './data/mysql/programs.json'
import mysql_quiz from './data/mysql/quiz.json'
import java_theory from './data/java/theory.json'
import java_programs from './data/java/programs.json'
import java_quiz from './data/java/quiz.json'
import php_theory from './data/php/theory.json'
import php_programs from './data/php/programs.json'
import php_quiz from './data/php/quiz.json'
import advjava_theory from './data/advjava/theory.json'
import advjava_programs from './data/advjava/programs.json'
import advjava_quiz from './data/advjava/quiz.json'

export const subjects = [
  { slug: 'python', nav: 'Python', card: 'Python Programming', subtitle: 'Python Programming', name: 'Python', theory: python_theory, programs: python_programs, quiz: python_quiz },
  { slug: 'mysql', nav: 'MySQL', card: 'MySQL Database', subtitle: 'MySQL Database', name: 'MySQL', theory: mysql_theory, programs: mysql_programs, quiz: mysql_quiz },
  { slug: 'java', nav: 'Java', card: 'Core Java', subtitle: 'Core Java Programming', name: 'Core Java', theory: java_theory, programs: java_programs, quiz: java_quiz },
  { slug: 'php', nav: 'PHP', card: 'PHP Programming', subtitle: 'PHP Programming', name: 'PHP', theory: php_theory, programs: php_programs, quiz: php_quiz },
  { slug: 'advjava', nav: 'Advanced Java', card: 'Advanced Java', subtitle: 'Advanced Java Programming', name: 'Advanced Java', theory: advjava_theory, programs: advjava_programs, quiz: advjava_quiz },
]

export const getSubject = (slug) => subjects.find((s) => s.slug === slug)
