/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Implement the functions needed to solve the exercise here.
 * Do not forget to export them so they are available for the
 * tests. Here an example of the syntax as reminder:
 *
 * export function yourFunction(...) {
 *   ...
 * }
 */
export function cookingStatus(remainingTime) {
  if (remainingTime === undefined) {
    return 'You forgot to set the timer.';
  }
  if (remainingTime === 0) {
    return 'Lasagna is done.';
  }
  return 'Not done, please wait.';
}

export function preparationTime(layers, averagePreparationTime = 2) {
  return layers.length * averagePreparationTime;
}

export function quantities(layers) {
  let noodlesCounter = 0;
  let sauceCounter = 0;
  for (let layer of layers) {
    if (layer === 'noodles') {
      noodlesCounter++;
    } else if (layer === 'sauce') {
      sauceCounter++;
    }
  }
  return {noodles: noodlesCounter*50, sauce: sauceCounter*0.2};
}

export function addSecretIngredient(ingredientsA, ingredientsB) {
  ingredientsB.push(ingredientsA[ingredientsA.length - 1]);
}

export function scaleRecipe(recipe, numberPortions) {
  let recipeScaled = {};
  for (let [ingredient, amount] of Object.entries(recipe)) {
    recipeScaled[ingredient] = amount * numberPortions / 2;
  }
  return recipeScaled;
}
