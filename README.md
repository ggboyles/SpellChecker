# Spell Checker

A simple spell checker built with **JavaScript** that uses **dynamic programming sequence alignment**
to find the closest matching words from a provided dictionary.

You can try it [here](https://ggboyles.github.io/SpellChecker/).


## Features
* Computes alignment penalties using:
  * **Exact match:** 0
  * **Consonant / Consonant or Vowel / Vowel mismatch:** 1
  * **Vowel / Consonant mismatch:** 3
  * **Gap:** 2
* Displays the **10 closest matching words** with the lowest alignment scores.
* Uses a dictionary ```.txt``` file containing words from *Pride and Prejudice*.


## Algorithm
Uses the **O(nm)** dynamic programming sequence alignment algorithm, which compares:
* **n** - Input word length
* **m** - Dictionary word length

A penalty matrix is filled using the above mismatch and gap costs, with the final cell
the minimum alignment score.


