
-- 1) Lock down has_role SECURITY DEFINER function: revoke from anon/public, allow only authenticated
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated;

-- 2) Hardening: restrictive policies on user_roles to guarantee only admins can write,
--    regardless of any other permissive policies.
CREATE POLICY "Only admins may insert roles"
  ON public.user_roles AS RESTRICTIVE
  FOR INSERT TO authenticated, anon
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Only admins may update roles"
  ON public.user_roles AS RESTRICTIVE
  FOR UPDATE TO authenticated, anon
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

CREATE POLICY "Only admins may delete roles"
  ON public.user_roles AS RESTRICTIVE
  FOR DELETE TO authenticated, anon
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

-- 3) Tighten the permissive public INSERT policies with input-shape constraints
--    (replaces WITH CHECK true with real bounds — defeats spam/oversize abuse).
DROP POLICY IF EXISTS "Anyone can submit inquiries" ON public.inquiries;
CREATE POLICY "Anyone can submit inquiries"
  ON public.inquiries FOR INSERT TO public
  WITH CHECK (
    char_length(name) BETWEEN 1 AND 120
    AND char_length(phone) BETWEEN 4 AND 25
    AND char_length(message) BETWEEN 1 AND 2000
    AND (email IS NULL OR char_length(email) <= 200)
    AND status = 'new'
  );

DROP POLICY IF EXISTS "Anyone can submit reviews" ON public.reviews;
CREATE POLICY "Anyone can submit reviews"
  ON public.reviews FOR INSERT TO public
  WITH CHECK (
    char_length(customer_name) BETWEEN 1 AND 120
    AND char_length(comment) BETWEEN 1 AND 2000
    AND rating BETWEEN 1 AND 5
    AND is_approved = false
  );

DROP POLICY IF EXISTS "Anyone can create orders" ON public.orders;
CREATE POLICY "Anyone can create orders"
  ON public.orders FOR INSERT TO public
  WITH CHECK (
    char_length(customer_name) BETWEEN 1 AND 120
    AND char_length(customer_phone) BETWEEN 4 AND 25
    AND status = 'pending'
    AND total >= 0
    AND subtotal >= 0
    AND (user_id IS NULL OR user_id = auth.uid())
  );

DROP POLICY IF EXISTS "Anyone can create order items" ON public.order_items;
CREATE POLICY "Anyone can create order items"
  ON public.order_items FOR INSERT TO public
  WITH CHECK (
    quantity BETWEEN 1 AND 100
    AND unit_price >= 0
    AND char_length(product_name) BETWEEN 1 AND 200
    AND EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = order_items.order_id
        AND o.created_at > now() - interval '10 minutes'
    )
  );
